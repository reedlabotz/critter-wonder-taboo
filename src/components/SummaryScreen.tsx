import type { Team, TurnEntry } from '../types';

interface SummaryScreenProps {
  team: Team;
  teams: Team[];
  turnHistory: TurnEntry[];
  isLastTurn: boolean;
  onCycleOutcome: (idx: number) => void;
  onNextTurn: () => void;
}

export function SummaryScreen({
  team,
  teams,
  turnHistory,
  isLastTurn,
  onCycleOutcome,
  onNextTurn
}: SummaryScreenProps) {
  const turnPts = turnHistory.reduce((sum, item) => sum + item.points, 0);

  return (
    <div className="flex-1 animate-pop" style={{ justifyContent: 'space-between', gap: 14 }}>
      <div className="stack" style={{ gap: 12 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 44 }}>⏰</div>
          <h2 style={{ margin: '4px 0', fontSize: 25, fontWeight: 900 }}>
            Time&apos;s Up, {team.name}!
          </h2>
          <div
            style={{
              fontSize: 18,
              fontWeight: 900,
              color: turnPts >= 0 ? 'var(--success)' : 'var(--error)'
            }}
          >
            Round Score: {turnPts >= 0 ? '+' : ''}
            {turnPts} points
          </div>
        </div>

        <div className="grid-2">
          {teams.map((t, idx) => (
            <div key={idx} className="panel between" style={{ padding: 14 }}>
              <span className="truncate" style={{ fontSize: 16, fontWeight: 900 }}>
                {t.emoji} {t.name}
              </span>
              <span className="tabular-nums" style={{ fontSize: 24, fontWeight: 900 }}>
                {t.score}
              </span>
            </div>
          ))}
        </div>

        <div className="panel stack" style={{ gap: 8 }}>
          <div className="between">
            <span className="label-caps">Cards This Turn</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--muted)' }}>
              Tap to fix
            </span>
          </div>
          {turnHistory.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 18, fontSize: 15, color: 'var(--muted)' }}>
              No cards were scored this turn.
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                maxHeight: 240,
                overflowY: 'auto'
              }}
            >
              {turnHistory.map((item, idx) => {
                let badge = '⏭️ Skip';
                let bg = 'var(--secondary)';
                let fg = 'var(--secondary-fg)';
                if (item.outcome === 'gotIt') {
                  badge = `✅ +${item.points}`;
                  bg = 'rgba(22,163,74,0.15)';
                  fg = 'var(--success)';
                } else if (item.outcome === 'taboo') {
                  badge = '🚨 -1';
                  bg = 'var(--error-soft)';
                  fg = 'var(--error)';
                }

                return (
                  <button
                    key={idx}
                    onClick={() => onCycleOutcome(idx)}
                    className="between"
                    style={{
                      width: '100%',
                      padding: 12,
                      borderRadius: 12,
                      border: '1px solid var(--card-border)',
                      background: 'var(--bg)',
                      textAlign: 'left'
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div className="truncate" style={{ fontSize: 17, fontWeight: 900 }}>
                        {item.card.word}
                      </div>
                    </div>
                    <span
                      style={{
                        padding: '6px 12px',
                        borderRadius: 10,
                        fontSize: 14,
                        fontWeight: 900,
                        background: bg,
                        color: fg,
                        flexShrink: 0
                      }}
                    >
                      {badge}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <button onClick={onNextTurn} className="btn-primary">
        {isLastTurn ? 'See Final Winner! 🏆' : "Next Team's Turn →"}
      </button>
    </div>
  );
}
