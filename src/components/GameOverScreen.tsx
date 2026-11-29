import type { Team } from '../types';

interface GameOverScreenProps {
  teams: Team[];
  onPlayAgain: () => void;
  onBackToSetup: () => void;
}

export function GameOverScreen({ teams, onPlayAgain, onBackToSetup }: GameOverScreenProps) {
  const maxScore = Math.max(...teams.map((t) => t.score));
  const winners = teams.filter((t) => t.score === maxScore);

  let headline = "It's a Tie! 🤝";
  let winnerEmoji = '🎉';
  if (winners.length === 1) {
    headline = `${winners[0].name} Wins!`;
    winnerEmoji = winners[0].emoji;
  } else if (winners.length < teams.length) {
    headline = `Tie: ${winners.map((w) => w.name).join(' & ')}!`;
  }

  return (
    <div className="flex-1 animate-pop" style={{ justifyContent: 'center', gap: 20 }}>
      <div className="panel" style={{ textAlign: 'center', padding: '28px 20px', borderRadius: 26 }}>
        <div style={{ fontSize: 68, lineHeight: 1 }}>{winnerEmoji}</div>
        <div className="label-caps" style={{ marginTop: 12 }}>
          Game Over
        </div>
        <h2 style={{ margin: '6px 0 18px', fontSize: 30, fontWeight: 900 }}>{headline}</h2>
        <div className="grid-2">
          {teams.map((t, idx) => (
            <div
              key={idx}
              style={{
                padding: 16,
                borderRadius: 16,
                border: '1px solid var(--card-border)',
                background: 'var(--bg)'
              }}
            >
              <div style={{ fontSize: 32 }}>{t.emoji}</div>
              <div className="truncate" style={{ fontSize: 16, fontWeight: 900, marginTop: 4 }}>
                {t.name}
              </div>
              <div className="tabular-nums" style={{ fontSize: 38, fontWeight: 900, marginTop: 4 }}>
                {t.score}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="stack" style={{ gap: 10 }}>
        <button onClick={onPlayAgain} className="btn-primary">
          Play Again! 🔄
        </button>
        <button
          onClick={onBackToSetup}
          className="btn-ghost"
          style={{ width: '100%', padding: 14, fontSize: 14 }}
        >
          Change Settings ⚙️
        </button>
      </div>
    </div>
  );
}
