import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GameOverScreen } from './components/GameOverScreen';
import { JudgeScreen } from './components/JudgeScreen';
import { PlayScreen } from './components/PlayScreen';
import { ReadyScreen } from './components/ReadyScreen';
import { SetupScreen } from './components/SetupScreen';
import { SummaryScreen } from './components/SummaryScreen';
import { CARDS, TEAM_PRESETS } from './data/cards';
import type {
  Card,
  CardOutcome,
  HostSyncState,
  JudgeConnectionStatus,
  PeerMessage,
  Screen,
  Team,
  ThemeId,
  TurnEntry
} from './types';
import { getAudioCtx, playSound } from './utils/audio';
import { launchConfetti } from './utils/confetti';
import { buildDeck } from './utils/deck';
import {
  generateRoomCode,
  joinJudgeSession,
  startHostSession,
  type PeerSession
} from './utils/peer';

function getInitialJudgeCode(): string | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const code = params.get('judge');
  return code && /^\d{4}$/.test(code) ? code : null;
}

export function App() {
  const initialJudgeCode = useMemo(getInitialJudgeCode, []);
  const [isJudgeMode, setIsJudgeMode] = useState(Boolean(initialJudgeCode));

  // Host / Main Game state
  const [screen, setScreen] = useState<Screen>('setup');
  const [teams, setTeams] = useState<Team[]>(() => [
    { ...TEAM_PRESETS[0], score: 0 },
    { ...TEAM_PRESETS[1], score: 0 }
  ]);
  const [roundDuration, setRoundDuration] = useState(60);
  const [roundsPerTeam, setRoundsPerTeam] = useState(3);
  const [selectedTheme, setSelectedTheme] = useState<ThemeId>('all');
  const [soundOn, setSoundOn] = useState(true);

  const [currentTeamIdx, setCurrentTeamIdx] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const [deck, setDeck] = useState<Card[]>([]);
  const [deckIdx, setDeckIdx] = useState(0);
  const [cardKey, setCardKey] = useState(0);
  const [cardAnim, setCardAnim] = useState<'pop' | 'shake'>('pop');
  const [timeLeft, setTimeLeft] = useState(60);
  const [isPaused, setIsPaused] = useState(false);
  const [turnHistory, setTurnHistory] = useState<TurnEntry[]>([]);

  // Judge Buzz & Undo state on Host
  const [buzzPending, setBuzzPending] = useState(false);
  const [canUndoBuzz, setCanUndoBuzz] = useState(false);
  const buzzTimerRef = useRef<number | null>(null);

  // PeerJS Host state
  const [roomCode] = useState(generateRoomCode);
  const [hostStatus, setHostStatus] = useState<JudgeConnectionStatus>('idle');
  const hostSessionRef = useRef<PeerSession | null>(null);

  // PeerJS Judge Client state
  const [judgeStatus, setJudgeStatus] = useState<JudgeConnectionStatus>('idle');
  const [judgeError, setJudgeError] = useState<string | null>(null);
  const [judgeSyncState, setJudgeSyncState] = useState<HostSyncState | null>(null);
  const judgeSessionRef = useRef<PeerSession | null>(null);

  const confettiRef = useRef<HTMLCanvasElement | null>(null);
  const turnHistoryRef = useRef<TurnEntry[]>([]);
  turnHistoryRef.current = turnHistory;

  const soundOnRef = useRef(soundOn);
  soundOnRef.current = soundOn;

  const clearBuzzTimer = useCallback(() => {
    if (buzzTimerRef.current !== null) {
      window.clearTimeout(buzzTimerRef.current);
      buzzTimerRef.current = null;
    }
  }, []);

  const drawNextCard = useCallback(
    (anim: 'pop' | 'shake') => {
      setCardAnim(anim);
      setCardKey((k) => k + 1);
      setDeckIdx((idx) => {
        const nextIdx = idx + 1;
        if (nextIdx >= deck.length) {
          setDeck(buildDeck(CARDS, selectedTheme));
          return 0;
        }
        return nextIdx;
      });
    },
    [deck.length, selectedTheme]
  );

  const finishTurn = useCallback(() => {
    clearBuzzTimer();
    setBuzzPending(false);
    setCanUndoBuzz(false);
    const turnTotal = turnHistoryRef.current.reduce((sum, item) => sum + item.points, 0);
    setTeams((prev) =>
      prev.map((t, idx) => (idx === currentTeamIdx ? { ...t, score: t.score + turnTotal } : t))
    );
    setScreen('summary');
  }, [clearBuzzTimer, currentTeamIdx]);

  // Keep refs for PeerJS callbacks so they always read fresh state
  const hostHandlersRef = useRef({
    onBuzz: () => {},
    onOops: () => {}
  });

  hostHandlersRef.current = {
    onBuzz: () => {
      if (screen !== 'playing' || isPaused || buzzPending) return;
      const card = deck[deckIdx];
      if (!card) return;

      // Play boop on both phones
      playSound('boop', soundOnRef.current);
      hostSessionRef.current?.send({ type: 'boop' });

      setBuzzPending(true);
      setCanUndoBuzz(false);
      clearBuzzTimer();

      buzzTimerRef.current = window.setTimeout(() => {
        buzzTimerRef.current = null;
        setBuzzPending(false);
        setCanUndoBuzz(true);
        setTurnHistory((prev) => [...prev, { card, outcome: 'taboo', points: -1 }]);
        drawNextCard('shake');
      }, 2000);
    },
    onOops: () => {
      if (screen !== 'playing') return;

      if (buzzPending) {
        clearBuzzTimer();
        setBuzzPending(false);
        setCanUndoBuzz(false);
        setTimeLeft((t) => t + 5);
        playSound('undo', soundOnRef.current);
        return;
      }

      if (canUndoBuzz) {
        setCanUndoBuzz(false);
        setTimeLeft((t) => t + 5);
        setTurnHistory((prev) => {
          if (prev.length === 0) return prev;
          const last = prev[prev.length - 1];
          if (last.outcome !== 'taboo') return prev;
          return prev.slice(0, -1);
        });
        setDeckIdx((idx) => Math.max(0, idx - 1));
        setCardAnim('pop');
        setCardKey((k) => k + 1);
        playSound('undo', soundOnRef.current);
      }
    }
  };

  // Start Host PeerJS session when not in Judge mode
  useEffect(() => {
    if (isJudgeMode) return;
    setHostStatus('hosting');
    const session = startHostSession(roomCode, {
      onReady: () => setHostStatus('hosting'),
      onJudgeConnected: () => setHostStatus('connected'),
      onJudgeDisconnected: () => setHostStatus('hosting'),
      onMessage: (msg: PeerMessage) => {
        if (msg.type === 'buzz') hostHandlersRef.current.onBuzz();
        if (msg.type === 'oops') hostHandlersRef.current.onOops();
      },
      onError: () => setHostStatus('error')
    });
    hostSessionRef.current = session;
    return () => {
      session.close();
      hostSessionRef.current = null;
    };
  }, [isJudgeMode, roomCode]);

  const currentCard = deck[deckIdx] ?? CARDS[0];
  const turnPoints = turnHistory.reduce((sum, item) => sum + item.points, 0);

  // Sync Host state to connected Judge phone
  useEffect(() => {
    if (isJudgeMode || hostStatus !== 'connected') return;
    hostSessionRef.current?.send({
      type: 'sync',
      state: {
        screen,
        team: teams[currentTeamIdx],
        teams,
        card: screen === 'playing' ? currentCard : null,
        cardKey,
        turnPoints,
        timeLeft,
        roundDuration,
        isPaused,
        buzzPending,
        canUndoBuzz,
        currentRound,
        roundsPerTeam
      }
    });
  }, [
    isJudgeMode,
    hostStatus,
    screen,
    teams,
    currentTeamIdx,
    currentCard,
    cardKey,
    turnPoints,
    timeLeft,
    roundDuration,
    isPaused,
    buzzPending,
    canUndoBuzz,
    currentRound,
    roundsPerTeam
  ]);

  // Game countdown timer (paused during manual pause or 2s buzz notice)
  useEffect(() => {
    if (isJudgeMode || screen !== 'playing' || isPaused || buzzPending) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1;
        if (next > 0 && next <= 5) {
          playSound('tick', soundOnRef.current);
        }
        if (next <= 0) {
          window.clearInterval(id);
          playSound('timeUp', soundOnRef.current);
          queueMicrotask(finishTurn);
          return 0;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isJudgeMode, screen, isPaused, buzzPending, finishTurn]);

  useEffect(() => {
    if (screen !== 'gameover') return;
    return launchConfetti(confettiRef.current);
  }, [screen]);

  // Judge connection handler
  const connectAsJudge = useCallback((code: string) => {
    judgeSessionRef.current?.close();
    setJudgeError(null);
    setJudgeStatus('connecting');

    const session = joinJudgeSession(code, {
      onConnected: () => setJudgeStatus('connected'),
      onDisconnected: () => {
        setJudgeStatus('idle');
        setJudgeSyncState(null);
      },
      onMessage: (msg: PeerMessage) => {
        if (msg.type === 'sync') {
          setJudgeSyncState(msg.state);
        } else if (msg.type === 'boop') {
          playSound('boop', soundOnRef.current);
        }
      },
      onError: (err) => {
        setJudgeStatus('error');
        setJudgeError(err);
      }
    });
    judgeSessionRef.current = session;
  }, []);

  // Auto-connect if launched with ?judge=CODE
  useEffect(() => {
    if (initialJudgeCode) {
      connectAsJudge(initialJudgeCode);
    }
    return () => {
      judgeSessionRef.current?.close();
    };
  }, [initialJudgeCode, connectAsJudge]);

  const handleAddTeam = () => {
    setTeams((prev) => {
      if (prev.length >= TEAM_PRESETS.length) return prev;
      const preset = TEAM_PRESETS[prev.length];
      return [...prev, { name: preset.name, emoji: preset.emoji, score: 0 }];
    });
  };

  const handleRemoveTeam = (idx: number) => {
    setTeams((prev) => (prev.length <= 2 ? prev : prev.filter((_, i) => i !== idx)));
  };

  const handleRenameTeam = (idx: number, name: string) => {
    setTeams((prev) => prev.map((t, i) => (i === idx ? { ...t, name } : t)));
  };

  const handleStartMatch = () => {
    getAudioCtx();
    clearBuzzTimer();
    setBuzzPending(false);
    setCanUndoBuzz(false);
    setTeams((prev) => prev.map((t) => ({ ...t, score: 0 })));
    setCurrentTeamIdx(0);
    setCurrentRound(1);
    setDeck(buildDeck(CARDS, selectedTheme));
    setDeckIdx(0);
    setScreen('ready');
  };

  const handleStartTurn = () => {
    getAudioCtx();
    clearBuzzTimer();
    setBuzzPending(false);
    setCanUndoBuzz(false);
    setTimeLeft(roundDuration);
    setIsPaused(false);
    setTurnHistory([]);
    setCardAnim('pop');
    setCardKey((k) => k + 1);
    setScreen('playing');
  };

  const handleCardAction = (outcome: CardOutcome) => {
    if (isPaused || buzzPending || screen !== 'playing') return;
    const card = deck[deckIdx];
    if (!card) return;

    setCanUndoBuzz(false);
    const points = outcome === 'gotIt' ? 1 : outcome === 'taboo' ? -1 : 0;
    playSound(outcome, soundOn);
    setTurnHistory((prev) => [...prev, { card, outcome, points }]);
    drawNextCard(outcome === 'taboo' ? 'shake' : 'pop');
  };

  const handleCycleOutcome = (idx: number) => {
    const item = turnHistory[idx];
    if (!item) return;

    const nextOutcome: CardOutcome =
      item.outcome === 'gotIt' ? 'skip' : item.outcome === 'skip' ? 'taboo' : 'gotIt';
    const nextPoints = nextOutcome === 'gotIt' ? 1 : nextOutcome === 'taboo' ? -1 : 0;
    const diff = nextPoints - item.points;

    setTurnHistory((prev) =>
      prev.map((entry, i) =>
        i === idx ? { ...entry, outcome: nextOutcome, points: nextPoints } : entry
      )
    );
    setTeams((prev) =>
      prev.map((t, i) => (i === currentTeamIdx ? { ...t, score: t.score + diff } : t))
    );
  };

  const handleNextTurn = () => {
    const nextTeam = currentTeamIdx + 1;
    if (nextTeam >= teams.length) {
      const nextRound = currentRound + 1;
      setCurrentTeamIdx(0);
      setCurrentRound(nextRound);
      setScreen(nextRound > roundsPerTeam ? 'gameover' : 'ready');
    } else {
      setCurrentTeamIdx(nextTeam);
      setScreen('ready');
    }
  };

  const isLastTurn = currentTeamIdx === teams.length - 1 && currentRound >= roundsPerTeam;

  return (
    <>
      <canvas ref={confettiRef} id="confetti-canvas" className="hidden" />
      <div className="app-shell">
        {isJudgeMode ? (
          <JudgeScreen
            initialCode={initialJudgeCode ?? ''}
            status={judgeStatus}
            errorMsg={judgeError}
            syncState={judgeSyncState}
            soundOn={soundOn}
            onToggleSound={() => setSoundOn((s) => !s)}
            onConnect={connectAsJudge}
            onDisconnect={() => {
              judgeSessionRef.current?.close();
              judgeSessionRef.current = null;
              setJudgeStatus('idle');
              setJudgeSyncState(null);
            }}
            onBuzz={() => judgeSessionRef.current?.send({ type: 'buzz' })}
            onOops={() => judgeSessionRef.current?.send({ type: 'oops' })}
            onExitJudgeMode={() => {
              judgeSessionRef.current?.close();
              judgeSessionRef.current = null;
              setIsJudgeMode(false);
              if (window.location.search.includes('judge=')) {
                window.history.replaceState({}, '', window.location.pathname);
              }
            }}
          />
        ) : (
          <>
            {screen === 'setup' && (
              <SetupScreen
                teams={teams}
                selectedTheme={selectedTheme}
                roundDuration={roundDuration}
                roundsPerTeam={roundsPerTeam}
                soundOn={soundOn}
                roomCode={roomCode}
                hostStatus={hostStatus}
                onToggleSound={() => setSoundOn((s) => !s)}
                onAddTeam={handleAddTeam}
                onRemoveTeam={handleRemoveTeam}
                onRenameTeam={handleRenameTeam}
                onSelectTheme={setSelectedTheme}
                onSelectDuration={setRoundDuration}
                onSelectRounds={setRoundsPerTeam}
                onStartMatch={handleStartMatch}
                onOpenJudgeMode={() => setIsJudgeMode(true)}
              />
            )}
            {screen === 'ready' && (
              <ReadyScreen
                teams={teams}
                currentTeamIdx={currentTeamIdx}
                currentRound={currentRound}
                roundsPerTeam={roundsPerTeam}
                roundDuration={roundDuration}
                onStartTurn={handleStartTurn}
                onBackToSetup={() => setScreen('setup')}
              />
            )}
            {screen === 'playing' && (
              <PlayScreen
                team={teams[currentTeamIdx]}
                card={currentCard}
                cardKey={cardKey}
                cardAnim={cardAnim}
                turnPoints={turnPoints}
                timeLeft={timeLeft}
                roundDuration={roundDuration}
                isPaused={isPaused}
                buzzPending={buzzPending}
                judgeConnected={hostStatus === 'connected'}
                onTogglePause={() => setIsPaused((p) => !p)}
                onCardAction={handleCardAction}
              />
            )}
            {screen === 'summary' && (
              <SummaryScreen
                team={teams[currentTeamIdx]}
                teams={teams}
                turnHistory={turnHistory}
                isLastTurn={isLastTurn}
                onCycleOutcome={handleCycleOutcome}
                onNextTurn={handleNextTurn}
              />
            )}
            {screen === 'gameover' && (
              <GameOverScreen
                teams={teams}
                onPlayAgain={handleStartMatch}
                onBackToSetup={() => setScreen('setup')}
              />
            )}
          </>
        )}
      </div>
    </>
  );
}
