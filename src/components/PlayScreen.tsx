import type { Card, CardOutcome, Team } from '../types';

interface PlayScreenProps {
  team: Team;
  card: Card;
  cardKey: number;
  cardAnim: 'pop' | 'shake';
  turnPoints: number;
  timeLeft: number;
  roundDuration: number;
  isPaused: boolean;
  buzzPending: boolean;
  judgeConnected: boolean;
  onTogglePause: () => void;
  onCardAction: (outcome: CardOutcome) => void;
}

export function PlayScreen({
  team,
  card,
  cardKey,
  cardAnim,
  turnPoints,
  timeLeft,
  roundDuration,
  isPaused,
  buzzPending,
  judgeConnected,
  onTogglePause,
  onCardAction
}: PlayScreenProps) {
  const pct = Math.max(0, (timeLeft / roundDuration) * 100);
  const barColor =
    timeLeft <= 5 ? 'var(--error)' : timeLeft <= 15 ? 'var(--warning)' : 'var(--primary)';

  return (
    <div className="flex-1" style={{ justifyContent: 'space-between', gap: 12 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="between">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <span style={{ fontSize: 22 }}>{team.emoji}</span>
            <span className="truncate" style={{ fontSize: 16, fontWeight: 800 }}>
              {team.name}
            </span>
            <span
              className="tabular-nums"
              style={{
                padding: '3px 10px',
                borderRadius: 999,
                background: 'var(--card)',
                border: '1px solid var(--card-border)',
                fontSize: 14,
                fontWeight: 900
              }}
            >
              {turnPoints >= 0 ? '+' : ''}
              {turnPoints}
            </span>
            {judgeConnected && (
              <span title="Judge Connected" style={{ fontSize: 14 }}>
                ⚖️
              </span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              onClick={onTogglePause}
              className="btn-ghost"
              style={{ padding: '8px 12px', fontSize: 14 }}
            >
              {isPaused ? '▶' : '⏸'}
            </button>
            <div
              className={`tabular-nums ${timeLeft <= 5 ? 'animate-urgent' : ''}`}
              style={{ fontSize: 26, fontWeight: 900, minWidth: 48, textAlign: 'right' }}
            >
              {timeLeft}s
            </div>
          </div>
        </div>
        <div className="timer-track">
          <div className="timer-fill" style={{ width: `${pct}%`, backgroundColor: barColor }} />
        </div>
      </div>

      {isPaused ? (
        <div
          className="panel flex-1"
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            gap: 14,
            borderRadius: 24
          }}
        >
          <div style={{ fontSize: 52 }}>⏸️</div>
          <div style={{ fontSize: 24, fontWeight: 900 }}>Paused</div>
          <div style={{ fontSize: 16, color: 'var(--muted)' }}>
            Word hidden so nobody peeks
          </div>
          <button
            onClick={onTogglePause}
            className="btn-primary"
            style={{ width: 'auto', padding: '14px 28px', marginTop: 6 }}
          >
            Resume
          </button>
        </div>
      ) : (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div
            key={cardKey}
            className={`play-card ${
              buzzPending ? 'animate-shake' : cardAnim === 'shake' ? 'animate-shake' : 'animate-pop'
            }`}
            style={buzzPending ? { borderColor: 'var(--error)', borderWidth: 3 } : undefined}
          >
            {buzzPending && (
              <div
                style={{
                  background: 'var(--error)',
                  color: '#fff',
                  padding: '10px 14px',
                  textAlign: 'center',
                  fontSize: 15,
                  fontWeight: 900
                }}
              >
                🚨 BUZZED BY JUDGE! Next card in 2s…
              </div>
            )}
            <div className="card-body">
              <div className="target-box">
                <div className="target-word">{card.word}</div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div className="label-caps" style={{ color: 'var(--error)', textAlign: 'center' }}>
                  Don&apos;t Say
                </div>
                <div className="taboo-list">
                  {card.taboo.map((w) => (
                    <div key={w} className="taboo-pill">
                      {w}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={judgeConnected ? 'grid-2' : 'grid-3'}>
        {!judgeConnected && (
          <button
            onClick={() => onCardAction('taboo')}
            disabled={isPaused || buzzPending}
            className="action-btn btn-oops"
          >
            <span style={{ fontSize: 22 }}>🚨</span>
            <span>Oops! -1</span>
          </button>
        )}
        <button
          onClick={() => onCardAction('skip')}
          disabled={isPaused || buzzPending}
          className="action-btn btn-skip"
        >
          <span style={{ fontSize: 22 }}>⏭️</span>
          <span>Skip</span>
        </button>
        <button
          onClick={() => onCardAction('gotIt')}
          disabled={isPaused || buzzPending}
          className="action-btn btn-gotit"
        >
          <span style={{ fontSize: 22 }}>✅</span>
          <span>Got It! +1</span>
        </button>
      </div>
    </div>
  );
}
