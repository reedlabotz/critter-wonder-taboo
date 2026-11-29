import type { Team } from '../types';
import { CritterBadge } from './CritterBadge';

interface ReadyScreenProps {
  teams: Team[];
  currentTeamIdx: number;
  currentRound: number;
  roundsPerTeam: number;
  roundDuration: number;
  onStartTurn: () => void;
  onBackToSetup: () => void;
}

export function ReadyScreen({
  teams,
  currentTeamIdx,
  currentRound,
  roundsPerTeam,
  roundDuration,
  onStartTurn,
  onBackToSetup
}: ReadyScreenProps) {
  const team = teams[currentTeamIdx];

  return (
    <div
      className="flex-1 between animate-pop"
      style={{ flexDirection: 'column', alignItems: 'stretch', padding: '8px 0' }}
    >
      <div className="grid-2">
        {teams.map((t, idx) => (
          <div
            key={idx}
            className="panel between"
            style={{
              padding: '12px 14px',
              ...(idx === currentTeamIdx
                ? {
                    border: '2px solid var(--ink)',
                    background: 'var(--accent)',
                    color: 'var(--accent-fg)',
                    boxShadow: 'var(--shadow-sm)'
                  }
                : { opacity: 0.78 })
            }}
          >
            <span className="truncate" style={{ fontSize: 15, fontWeight: 900 }}>
              {t.emoji} {t.name}
            </span>
            <span className="tabular-nums" style={{ fontSize: 22, fontWeight: 900 }}>
              {t.score}
            </span>
          </div>
        ))}
      </div>

      <div className="play-card-wrap">
        <div className="play-card" style={{ textAlign: 'center' }}>
          <div className="card-body" style={{ padding: '26px 18px', gap: 12, alignItems: 'center' }}>
            <div className="corner-ticks" />
            <div
              style={{
                display: 'inline-block',
                alignSelf: 'center',
                padding: '5px 14px',
                borderRadius: 999,
                background: 'var(--card-inset)',
                border: '1.5px solid var(--border-soft)',
                fontSize: 13,
                fontWeight: 900,
                color: 'var(--muted)'
              }}
            >
              Round {currentRound} of {roundsPerTeam}
            </div>
            <CritterBadge emoji={team.emoji} size="lg" active />
            <h2 style={{ margin: 0, fontSize: 28, fontWeight: 900 }}>
              {team.name}
              {team.name.trim().toLowerCase().endsWith('s') ? "'" : "'s"} Turn
            </h2>
            <p style={{ margin: '2px 0 10px', fontSize: 16, color: 'var(--muted)' }}>
              Hand this phone to the <strong style={{ color: 'var(--ink)' }}>Clue Giver</strong>.
            </p>
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 12,
                background: 'var(--card-inset)',
                border: '1.5px solid var(--border-soft)',
                fontSize: 14,
                fontWeight: 700,
                color: 'var(--muted)'
              }}
            >
              Keep the screen hidden from your teammates. You have{' '}
              <strong style={{ color: 'var(--ink)' }}>{roundDuration} seconds</strong>.
            </div>
          </div>
        </div>
      </div>

      <div className="stack" style={{ gap: 8 }}>
        <button onClick={onStartTurn} className="btn-primary">
          Start Round
        </button>
        <button
          onClick={onBackToSetup}
          className="btn-ghost"
          style={{ width: '100%', padding: 13, color: 'var(--muted)' }}
        >
          ← Back to Setup
        </button>
      </div>
    </div>
  );
}
