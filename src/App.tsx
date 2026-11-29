import { useCallback, useEffect, useRef, useState } from 'react';
import { GameOverScreen } from './components/GameOverScreen';
import { PlayScreen } from './components/PlayScreen';
import { ReadyScreen } from './components/ReadyScreen';
import { SetupScreen } from './components/SetupScreen';
import { SummaryScreen } from './components/SummaryScreen';
import { CARDS, TEAM_PRESETS } from './data/cards';
import type { Card, CardOutcome, Screen, Team, ThemeId, TurnEntry } from './types';
import { getAudioCtx, playSound } from './utils/audio';
import { launchConfetti } from './utils/confetti';
import { buildDeck } from './utils/deck';

export function App() {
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

  const confettiRef = useRef<HTMLCanvasElement | null>(null);
  const turnHistoryRef = useRef<TurnEntry[]>([]);
  turnHistoryRef.current = turnHistory;

  const finishTurn = useCallback(() => {
    const turnTotal = turnHistoryRef.current.reduce((sum, item) => sum + item.points, 0);
    setTeams((prev) =>
      prev.map((t, idx) => (idx === currentTeamIdx ? { ...t, score: t.score + turnTotal } : t))
    );
    setScreen('summary');
  }, [currentTeamIdx]);

  useEffect(() => {
    if (screen !== 'playing' || isPaused) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1;
        if (next > 0 && next <= 5) {
          playSound('tick', soundOn);
        }
        if (next <= 0) {
          window.clearInterval(id);
          playSound('timeUp', soundOn);
          queueMicrotask(finishTurn);
          return 0;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [screen, isPaused, soundOn, finishTurn]);

  useEffect(() => {
    if (screen !== 'gameover') return;
    return launchConfetti(confettiRef.current);
  }, [screen]);

  const drawNextCard = (anim: 'pop' | 'shake') => {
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
  };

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
    setTeams((prev) => prev.map((t) => ({ ...t, score: 0 })));
    setCurrentTeamIdx(0);
    setCurrentRound(1);
    setDeck(buildDeck(CARDS, selectedTheme));
    setDeckIdx(0);
    setScreen('ready');
  };

  const handleStartTurn = () => {
    getAudioCtx();
    setTimeLeft(roundDuration);
    setIsPaused(false);
    setTurnHistory([]);
    setCardAnim('pop');
    setCardKey((k) => k + 1);
    setScreen('playing');
  };

  const handleCardAction = (outcome: CardOutcome) => {
    if (isPaused || screen !== 'playing') return;
    const card = deck[deckIdx];
    if (!card) return;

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

  const currentCard = deck[deckIdx] ?? CARDS[0];
  const turnPoints = turnHistory.reduce((sum, item) => sum + item.points, 0);
  const isLastTurn = currentTeamIdx === teams.length - 1 && currentRound >= roundsPerTeam;

  return (
    <>
      <canvas ref={confettiRef} id="confetti-canvas" className="hidden" />
      <div className="app-shell">
        {screen === 'setup' && (
          <SetupScreen
            teams={teams}
            selectedTheme={selectedTheme}
            roundDuration={roundDuration}
            roundsPerTeam={roundsPerTeam}
            soundOn={soundOn}
            onToggleSound={() => setSoundOn((s) => !s)}
            onAddTeam={handleAddTeam}
            onRemoveTeam={handleRemoveTeam}
            onRenameTeam={handleRenameTeam}
            onSelectTheme={setSelectedTheme}
            onSelectDuration={setRoundDuration}
            onSelectRounds={setRoundsPerTeam}
            onStartMatch={handleStartMatch}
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
      </div>
    </>
  );
}
