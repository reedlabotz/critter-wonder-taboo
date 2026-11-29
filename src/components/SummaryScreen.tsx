import type { Team, TurnEntry } from '../types';
import { BellIcon, CheckIcon, SkipIcon } from './Icons';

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
        <div style={{ textAlign: 'center', paddingTop: 4 }}>
          <div style={{ fontSize: 42, lineHeight: 1 }}>{team.emoji}</div>
          <h2 style={{ margin: '6px 0 4px', fontSize: 26, fontWeight: 900 }}>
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
            {turnPts} {Math.abs(turnPts) === 1 ? 'point' : 'points'}
          </div>
        </div>

        <div className="grid-2">
          {teams.map((t, idx) => (
            <div key={idx} className="panel between" style={{ padding: '12px 14px' }}>
              <span className="truncate" style={{ fontSize: 15, fontWeight: 900 }}>
                {t.emoji} {t.name}
              </span>
              <span className="tabular-nums" style={{ fontSize: 22, fontWeight: 900 }}>
                {t.score}
              </span>
            </div>
          ))}
        </div>

        <div className="panel stack" style={{ gap: 8 }}>
          <div className="between">
            <span className="label-caps">Cards This Turn</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--muted)' }}>
              Tap to adjust
            </span>
          </div>
          {turnHistory.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 16, fontSize: 15, color: 'var(--muted)' }}>
              No cards played this round.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {turnHistory.map((item, idx) => {
                let bg = 'var(--secondary)';
                let fg = 'var(--secondary-fg)';
                let label = 'Skip';
                let icon = <SkipIcon size={14} />;

                if (item.outcome === 'gotIt') {
                  bg = 'var(--success-soft)';
                  fg = 'var(--success)';
                  label = `+${item.points}`;
                  icon = <CheckIcon size={14} />;
                } else if (item.outcome === 'taboo') {
                  bg = 'var(--error-soft)';
                  fg = 'var(--error)';
                  label = '-1';
                  icon = <BellIcon size={14} />;
                }

                return (
                  <button
                    key={idx}
                    onClick={() => onCycleOutcome(idx)}
                    className="between"
                    style={{
                      width: '100%',
                      padding: '11px 12px',
                      borderRadius: 12,
                      border: '1.5px solid var(--border-soft)',
                      background: 'var(--card-inset)',
                      textAlign: 'left'
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div className="truncate" style={{ fontSize: 16, fontWeight: 900 }}>
                        {item.card.word}
                      </div>
                    </div>
                    <span
                      style={{
                        padding: '5px 11px',
                        borderRadius: 10,
                        fontSize: 14,
                        fontWeight: 900,
                        background: bg,
                        color: fg,
                        flexShrink: 0,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4
                      }}
                    >
                      {icon}
                      <span>{label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <button onClick={onNextTurn} className="btn-primary">
        {isLastTurn ? 'See Final Winner' : "Next Team's Turn →"}
      </button>
    </div>
  );
}
