import type { Team } from '../types';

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
              padding: 14,
              ...(idx === currentTeamIdx
                ? { borderColor: 'var(--primary)', boxShadow: '0 0 0 2px rgba(37,99,235,0.2)' }
                : { opacity: 0.75 })
            }}
          >
            <span className="truncate" style={{ fontSize: 16, fontWeight: 900 }}>
              {t.emoji} {t.name}
            </span>
            <span className="tabular-nums" style={{ fontSize: 24, fontWeight: 900 }}>
              {t.score}
            </span>
          </div>
        ))}
      </div>

      <div className="panel" style={{ textAlign: 'center', padding: '28px 20px', borderRadius: 26 }}>
        <div
          style={{
            display: 'inline-block',
            padding: '6px 14px',
            borderRadius: 999,
            background: 'var(--bg)',
            border: '1px solid var(--card-border)',
            fontSize: 14,
            fontWeight: 900,
            color: 'var(--muted)'
          }}
        >
          Round {currentRound} of {roundsPerTeam}
        </div>
        <div style={{ fontSize: 64, margin: '14px 0 8px' }}>{team.emoji}</div>
        <h2 style={{ margin: 0, fontSize: 26, fontWeight: 900 }}>{team.name}&apos;s Turn!</h2>
        <p style={{ margin: '8px 0 18px', fontSize: 17, color: 'var(--muted)' }}>
          Pass the phone to the <strong>Clue Giver</strong>.
        </p>
        <div
          style={{
            padding: 14,
            borderRadius: 14,
            background: 'var(--bg)',
            border: '1px solid var(--card-border)',
            fontSize: 15,
            fontWeight: 700,
            color: 'var(--muted)'
          }}
        >
          🙈 Keep the screen hidden from your teammates! You have{' '}
          <strong>{roundDuration} seconds</strong>.
        </div>
      </div>

      <div className="stack" style={{ gap: 8 }}>
        <button onClick={onStartTurn} className="btn-primary">
          Start Round! ⏱️
        </button>
        <button
          onClick={onBackToSetup}
          style={{ padding: 12, fontSize: 15, fontWeight: 800, color: 'var(--muted)' }}
        >
          ← Back to Setup
        </button>
      </div>
    </div>
  );
}
