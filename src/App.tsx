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
import { triggerHaptic } from './utils/haptics';
import {
  generateRoomCode,
  joinJudgeSession,
  startHostSession,
  type PeerSession
} from './utils/peer';
import { loadPrefs, savePrefs } from './utils/storage';

function getInitialJudgeCode(): string | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const code = params.get('judge');
  return code && /^\d{4}$/.test(code) ? code : null;
}

const BUZZ_DELAY_MS = 1200;

export function App() {
  const initialJudgeCode = useMemo(getInitialJudgeCode, []);
  const initialPrefs = useMemo(loadPrefs, []);
  const [isJudgeMode, setIsJudgeMode] = useState(Boolean(initialJudgeCode));

  // Host / Main Game state (hydrated from localStorage)
  const [screen, setScreen] = useState<Screen>('setup');
  const [teams, setTeams] = useState<Team[]>(initialPrefs.teams);
  const [roundDuration, setRoundDuration] = useState(initialPrefs.roundDuration);
  const [roundsPerTeam, setRoundsPerTeam] = useState(initialPrefs.roundsPerTeam);
  const [selectedTheme, setSelectedTheme] = useState<ThemeId>(initialPrefs.selectedTheme);
  const [soundOn, setSoundOn] = useState(initialPrefs.soundOn);

  const [currentTeamIdx, setCurrentTeamIdx] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const [deckState, setDeckState] = useState<{ cards: Card[]; index: number }>({
    cards: CARDS,
    index: 0
  });
  const [cardKey, setCardKey] = useState(0);
  const [cardAnim, setCardAnim] = useState<'pop' | 'shake'>('pop');
  const [timeLeft, setTimeLeft] = useState(initialPrefs.roundDuration);
  const [isPaused, setIsPaused] = useState(false);
  const [turnHistory, setTurnHistory] = useState<TurnEntry[]>([]);
  const [turnShowOops, setTurnShowOops] = useState(true);

  // Judge Buzz & Undo state on Host
  const [buzzPending, setBuzzPending] = useState(false);
  const [canUndoBuzz, setCanUndoBuzz] = useState(false);
  const buzzTimerRef = useRef<number | null>(null);
  const lastBuzzedCardRef = useRef<Card | null>(null);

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

  // Persist user preferences
  useEffect(() => {
    savePrefs({ teams, roundDuration, roundsPerTeam, selectedTheme, soundOn });
  }, [teams, roundDuration, roundsPerTeam, selectedTheme, soundOn]);

  // Keep screen awake during active play or connected Judge session
  useEffect(() => {
    const shouldKeepAwake =
      (!isJudgeMode && screen === 'playing' && !isPaused) ||
      (isJudgeMode && judgeStatus === 'connected');

    if (!shouldKeepAwake || typeof navigator === 'undefined' || !('wakeLock' in navigator)) {
      return;
    }

    let sentinel: WakeLockSentinel | null = null;
    let cancelled = false;

    const requestLock = () => {
      navigator.wakeLock
        .request('screen')
        .then((s) => {
          if (cancelled) {
            void s.release();
          } else {
            sentinel = s;
          }
        })
        .catch(() => {});
    };

    requestLock();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') requestLock();
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', handleVisibility);
      if (sentinel) {
        void sentinel.release().catch(() => {});
      }
    };
  }, [isJudgeMode, screen, isPaused, judgeStatus]);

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
      setDeckState((prev) => {
        const nextIndex = prev.index + 1;
        if (nextIndex >= prev.cards.length) {
          return { cards: buildDeck(CARDS, selectedTheme), index: 0 };
        }
        return { ...prev, index: nextIndex };
      });
    },
    [selectedTheme]
  );

  const finishTurn = useCallback(() => {
    clearBuzzTimer();
    setBuzzPending(false);
    setCanUndoBuzz(false);
    lastBuzzedCardRef.current = null;
    const turnTotal = turnHistoryRef.current.reduce((sum, item) => sum + item.points, 0);
    setTeams((prev) =>
      prev.map((t, idx) => (idx === currentTeamIdx ? { ...t, score: t.score + turnTotal } : t))
    );
    setScreen('summary');
  }, [clearBuzzTimer, currentTeamIdx]);

  const currentCard = deckState.cards[deckState.index] ?? CARDS[0];
  const turnPoints = turnHistory.reduce((sum, item) => sum + item.points, 0);
  const turnDuration = Math.max(15, roundDuration - (currentRound - 1) * 15);

  // Keep refs for PeerJS callbacks so they always read fresh state
  const hostHandlersRef = useRef({
    onBuzz: () => {},
    onOops: () => {}
  });

  hostHandlersRef.current = {
    onBuzz: () => {
      if (screen !== 'playing' || isPaused || buzzPending) return;
      const card = deckState.cards[deckState.index];
      if (!card) return;

      playSound('boop', soundOnRef.current);
      triggerHaptic('buzz');
      hostSessionRef.current?.send({ type: 'boop' });

      lastBuzzedCardRef.current = card;
      setBuzzPending(true);
      setCanUndoBuzz(false);
      clearBuzzTimer();

      buzzTimerRef.current = window.setTimeout(() => {
        buzzTimerRef.current = null;
        setBuzzPending(false);
        setCanUndoBuzz(true);
        setTurnHistory((prev) => [...prev, { card, outcome: 'taboo', points: -1 }]);
        drawNextCard('shake');
      }, BUZZ_DELAY_MS);
    },
    onOops: () => {
      if (screen !== 'playing') return;

      if (buzzPending) {
        clearBuzzTimer();
        setBuzzPending(false);
        setCanUndoBuzz(false);
        lastBuzzedCardRef.current = null;
        setTimeLeft((t) => t + 5);
        playSound('undo', soundOnRef.current);
        triggerHaptic('undo');
        return;
      }

      if (canUndoBuzz) {
        const buzzedCard = lastBuzzedCardRef.current;
        lastBuzzedCardRef.current = null;
        setCanUndoBuzz(false);
        setTimeLeft((t) => t + 5);
        setTurnHistory((prev) => {
          if (prev.length === 0) return prev;
          const last = prev[prev.length - 1];
          if (last.outcome !== 'taboo') return prev;
          return prev.slice(0, -1);
        });
        setDeckState((prev) => {
          if (prev.index > 0) {
            return { ...prev, index: prev.index - 1 };
          }
          if (buzzedCard) {
            return { cards: [buzzedCard, ...prev.cards], index: 0 };
          }
          return prev;
        });
        setCardAnim('pop');
        setCardKey((k) => k + 1);
        playSound('undo', soundOnRef.current);
        triggerHaptic('undo');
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
        cardNumber: deckState.index + 1,
        turnPoints,
        timeLeft,
        roundDuration: turnDuration,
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
    deckState.index,
    turnPoints,
    timeLeft,
    turnDuration,
    isPaused,
    buzzPending,
    canUndoBuzz,
    currentRound,
    roundsPerTeam
  ]);

  // Game countdown timer (pure state decrement; side effects handled in effect below)
  useEffect(() => {
    if (isJudgeMode || screen !== 'playing' || isPaused || buzzPending) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [isJudgeMode, screen, isPaused, buzzPending]);

  // Handle tick sounds and turn end cleanly outside state updaters
  useEffect(() => {
    if (isJudgeMode || screen !== 'playing' || isPaused || buzzPending) return;
    if (timeLeft > 0 && timeLeft <= 5) {
      playSound('tick', soundOnRef.current);
    } else if (timeLeft === 0) {
      playSound('timeUp', soundOnRef.current);
      triggerHaptic('timeUp');
      finishTurn();
    }
  }, [isJudgeMode, screen, isPaused, buzzPending, timeLeft, finishTurn]);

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
        setJudgeError('Disconnected from the main phone.');
      },
      onMessage: (msg: PeerMessage) => {
        if (msg.type === 'sync') {
          setJudgeSyncState(msg.state);
        } else if (msg.type === 'boop') {
          playSound('boop', soundOnRef.current);
          triggerHaptic('buzz');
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

  const handleCycleTeamEmoji = (idx: number) => {
    setTeams((prev) =>
      prev.map((t, i) => {
        if (i !== idx) return t;
        const curPresetIdx = TEAM_PRESETS.findIndex((p) => p.emoji === t.emoji);
        const nextPreset = TEAM_PRESETS[(curPresetIdx + 1) % TEAM_PRESETS.length];
        return { ...t, emoji: nextPreset.emoji };
      })
    );
  };

  const handleStartMatch = () => {
    getAudioCtx();
    clearBuzzTimer();
    setBuzzPending(false);
    setCanUndoBuzz(false);
    setTeams((prev) => prev.map((t) => ({ ...t, score: 0 })));
    setCurrentTeamIdx(0);
    setCurrentRound(1);
    setDeckState({ cards: buildDeck(CARDS, selectedTheme), index: 0 });
    setScreen('ready');
  };

  const handleStartTurn = () => {
    getAudioCtx();
    clearBuzzTimer();
    setBuzzPending(false);
    setCanUndoBuzz(false);
    setTurnShowOops(hostStatus !== 'connected');
    setTimeLeft(turnDuration);
    setIsPaused(false);
    setTurnHistory([]);
    setCardAnim('pop');
    setCardKey((k) => k + 1);
    setScreen('playing');
  };

  const handleCardAction = (outcome: CardOutcome) => {
    if (isPaused || buzzPending || screen !== 'playing') return;
    const card = deckState.cards[deckState.index];
    if (!card) return;

    setCanUndoBuzz(false);
    const points = outcome === 'gotIt' ? 1 : outcome === 'taboo' ? -1 : 0;
    playSound(outcome, soundOn);
    if (outcome === 'gotIt') triggerHaptic('gotIt');
    if (outcome === 'taboo') triggerHaptic('buzz');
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
                onCycleTeamEmoji={handleCycleTeamEmoji}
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
                roundDuration={turnDuration}
                onStartTurn={handleStartTurn}
                onBackToSetup={() => setScreen('setup')}
              />
            )}
            {screen === 'playing' && (
              <PlayScreen
                team={teams[currentTeamIdx]}
                card={currentCard}
                cardKey={cardKey}
                cardNumber={deckState.index + 1}
                cardAnim={cardAnim}
                turnPoints={turnPoints}
                timeLeft={timeLeft}
                roundDuration={turnDuration}
                isPaused={isPaused}
                buzzPending={buzzPending}
                showOopsButton={turnShowOops}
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
