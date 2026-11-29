import type { Team } from '../types';
import { CritterBadge } from './CritterBadge';
import { RotateIcon, SettingsIcon } from './Icons';

interface GameOverScreenProps {
  teams: Team[];
  onPlayAgain: () => void;
  onBackToSetup: () => void;
}

export function GameOverScreen({ teams, onPlayAgain, onBackToSetup }: GameOverScreenProps) {
  const maxScore = Math.max(...teams.map((t) => t.score));
  const winners = teams.filter((t) => t.score === maxScore);

  let headline = "It's a Tie!";
  let winnerEmoji = '🎉';
  if (winners.length === 1) {
    headline = `${winners[0].name} Wins!`;
    winnerEmoji = winners[0].emoji;
  } else if (winners.length < teams.length) {
    headline = `Tie: ${winners.map((w) => w.name).join(' & ')}!`;
  }

  return (
    <div className="flex-1 animate-pop" style={{ justifyContent: 'center', gap: 20 }}>
      <div className="play-card-wrap">
        <div className="play-card" style={{ textAlign: 'center' }}>
          <div className="card-body" style={{ padding: '26px 18px', gap: 14, alignItems: 'center' }}>
            <div className="corner-ticks" />
            <CritterBadge emoji={winnerEmoji} size="lg" active />
            <div className="label-caps">Final Score</div>
            <h2 style={{ margin: 0, fontSize: 30, fontWeight: 900 }}>{headline}</h2>
            <div className="grid-2" style={{ marginTop: 4, width: '100%' }}>
              {teams.map((t, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: 14,
                    borderRadius: 14,
                    border: '1.5px solid var(--border-soft)',
                    background: 'var(--card-inset)'
                  }}
                >
                  <div style={{ fontSize: 30 }}>{t.emoji}</div>
                  <div className="truncate" style={{ fontSize: 15, fontWeight: 900, marginTop: 4 }}>
                    {t.name}
                  </div>
                  <div
                    className="tabular-nums font-display"
                    style={{ fontSize: 34, fontWeight: 900, marginTop: 2 }}
                  >
                    {t.score}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="stack" style={{ gap: 10 }}>
        <button onClick={onPlayAgain} className="btn-primary">
          <RotateIcon />
          <span>Play Again</span>
        </button>
        <button
          onClick={onBackToSetup}
          className="btn-ghost"
          style={{ width: '100%', padding: 14, fontSize: 15 }}
        >
          <SettingsIcon />
          <span>Change Settings</span>
        </button>
      </div>
    </div>
  );
}
