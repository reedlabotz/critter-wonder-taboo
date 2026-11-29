import type { CSSProperties } from 'react';
import { THEME_ACCENTS } from '../data/cards';
import type { Card, CardOutcome, Team } from '../types';
import { BellIcon, CheckIcon, PauseIcon, PlayIcon, ScaleIcon, SkipIcon } from './Icons';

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
  showOopsButton: boolean;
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
  showOopsButton,
  judgeConnected,
  onTogglePause,
  onCardAction
}: PlayScreenProps) {
  const pct = Math.max(0, (timeLeft / roundDuration) * 100);
  const barColor =
    timeLeft <= 5 ? 'var(--error)' : timeLeft <= 15 ? 'var(--warning)' : 'var(--primary)';
  const deckAccent = THEME_ACCENTS[card.theme] ?? 'var(--primary)';

  return (
    <div className="flex-1" style={{ justifyContent: 'space-between', gap: 12 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="between">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <span style={{ fontSize: 22 }}>{team.emoji}</span>
            <span className="truncate" style={{ fontSize: 16, fontWeight: 900 }}>
              {team.name}
            </span>
            <span
              className="tabular-nums"
              style={{
                padding: '3px 10px',
                borderRadius: 999,
                background: 'var(--card)',
                border: '1.5px solid var(--border-soft)',
                fontSize: 14,
                fontWeight: 900
              }}
            >
              {turnPoints >= 0 ? '+' : ''}
              {turnPoints}
            </span>
            {judgeConnected && (
              <span
                title="Judge connected"
                style={{ color: 'var(--muted)', display: 'inline-flex', alignItems: 'center' }}
              >
                <ScaleIcon size={15} />
              </span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              onClick={onTogglePause}
              className="btn-icon"
              aria-label={isPaused ? 'Resume round' : 'Pause round'}
            >
              {isPaused ? <PlayIcon size={16} /> : <PauseIcon size={16} />}
            </button>
            <div
              className={`tabular-nums font-display ${timeLeft <= 5 ? 'animate-urgent' : ''}`}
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
          <PauseIcon size={40} />
          <div className="font-display" style={{ fontSize: 26, fontWeight: 900 }}>
            Round Paused
          </div>
          <div style={{ fontSize: 15, color: 'var(--muted)' }}>
            Card tucked away until you&apos;re ready.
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
            className={`play-card-wrap ${
              buzzPending ? 'animate-shake' : cardAnim === 'shake' ? 'animate-shake' : 'animate-pop'
            }`}
          >
            <div
              className="play-card"
              style={buzzPending ? { borderColor: 'var(--error)' } : undefined}
            >
              {buzzPending && (
                <div
                  style={{
                    background: 'var(--error)',
                    color: '#fffdf7',
                    borderRadius: 14,
                    padding: '9px 12px',
                    marginBottom: 8,
                    textAlign: 'center',
                    fontSize: 14,
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6
                  }}
                >
                  <BellIcon size={16} />
                  <span>Buzzed by Judge! Next card…</span>
                </div>
              )}
              <div
                className="card-body"
                style={{ '--deck-accent': deckAccent } as CSSProperties}
              >
                <div className="target-box">
                  <div className="target-word">{card.word}</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div className="label-caps" style={{ color: 'var(--error)', textAlign: 'center' }}>
                    Don&apos;t Say
                  </div>
                  <div className="taboo-ledger">
                    {card.taboo.map((w) => (
                      <div key={w} className="taboo-row">
                        {w}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={showOopsButton ? 'grid-3' : 'grid-2'}>
        {showOopsButton && (
          <button
            onClick={() => onCardAction('taboo')}
            disabled={isPaused || buzzPending}
            className="action-btn btn-oops"
          >
            <BellIcon size={21} />
            <span>Oops! -1</span>
          </button>
        )}
        <button
          onClick={() => onCardAction('skip')}
          disabled={isPaused || buzzPending}
          className="action-btn btn-skip"
        >
          <SkipIcon size={21} />
          <span>Skip</span>
        </button>
        <button
          onClick={() => onCardAction('gotIt')}
          disabled={isPaused || buzzPending}
          className="action-btn btn-gotit"
        >
          <CheckIcon size={21} />
          <span>Got It! +1</span>
        </button>
      </div>
    </div>
  );
}
