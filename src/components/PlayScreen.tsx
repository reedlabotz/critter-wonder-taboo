import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { Card, CardOutcome, Team } from '../types';
import { CritterBadge } from './CritterBadge';
import {
  BellIcon,
  CheckIcon,
  HourglassIcon,
  PauseIcon,
  PlayIcon,
  ScaleIcon,
  SkipIcon
} from './Icons';
import { TabooCard } from './TabooCard';

interface PlayScreenProps {
  team: Team;
  card: Card;
  cardKey: number;
  cardNumber: number;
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

const SWIPE_THRESHOLD = 85;

export function PlayScreen({
  team,
  card,
  cardKey,
  cardNumber,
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

  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startRef = useRef<{ x: number; y: number; pointerId: number; captured: boolean } | null>(
    null
  );

  useEffect(() => {
    if (isPaused || buzzPending) {
      startRef.current = null;
      setIsDragging(false);
      setDragX(0);
    }
  }, [isPaused, buzzPending]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (isPaused || buzzPending) return;
    startRef.current = { x: e.clientX, y: e.clientY, pointerId: e.pointerId, captured: false };
    setIsDragging(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (isPaused || buzzPending) return;
    const st = startRef.current;
    if (!st || e.pointerId !== st.pointerId) return;

    const dx = e.clientX - st.x;
    const dy = e.clientY - st.y;
    if (!st.captured) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        startRef.current = null;
        setIsDragging(false);
        setDragX(0);
        return;
      }
      st.captured = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDragX(dx);
  };

  const finishDrag = (e: PointerEvent<HTMLDivElement>) => {
    const st = startRef.current;
    if (!st || e.pointerId !== st.pointerId) return;
    const dx = e.clientX - st.x;
    startRef.current = null;
    setIsDragging(false);
    setDragX(0);

    if (isPaused || buzzPending) return;
    if (dx >= SWIPE_THRESHOLD) {
      onCardAction('gotIt');
    } else if (dx <= -SWIPE_THRESHOLD) {
      onCardAction('skip');
    }
  };

  const cancelDrag = () => {
    startRef.current = null;
    setIsDragging(false);
    setDragX(0);
  };

  const swipeProgress = Math.min(1, Math.abs(dragX) / SWIPE_THRESHOLD);
  const swipeDir = dragX > 18 ? 'gotIt' : dragX < -18 ? 'skip' : null;

  return (
    <div className="flex-1" style={{ justifyContent: 'space-between', gap: 12 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="between">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <CritterBadge emoji={team.emoji} size="sm" active />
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
              disabled={buzzPending}
              className="btn-icon"
              aria-label={isPaused ? 'Resume round' : 'Pause round'}
            >
              {isPaused ? <PlayIcon size={16} /> : <PauseIcon size={16} />}
            </button>
            <div
              className={`tabular-nums font-display ${timeLeft <= 5 ? 'animate-urgent' : ''}`}
              style={{
                fontSize: 24,
                fontWeight: 900,
                minWidth: 54,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: 4
              }}
            >
              <HourglassIcon size={16} />
              <span>{timeLeft}s</span>
            </div>
          </div>
        </div>
        <div className="timer-track">
          <div className="timer-fill" style={{ width: `${pct}%`, backgroundColor: barColor }} />
        </div>
      </div>

      {isPaused ? (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="play-card-wrap animate-pop">
            <div className="play-card">
              <div
                className="card-body card-back-pattern"
                style={{
                  minHeight: 372,
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  gap: 14
                }}
              >
                <div className="corner-ticks" />
                <div
                  className="font-display"
                  style={{
                    padding: '6px 18px',
                    borderRadius: 10,
                    border: '3px double var(--ink)',
                    background: 'var(--card)',
                    fontSize: 18,
                    fontWeight: 900,
                    letterSpacing: '0.1em',
                    transform: 'rotate(-3deg)'
                  }}
                >
                  PAUSED
                </div>
                <div style={{ fontSize: 15, color: 'var(--muted)', maxWidth: 220 }}>
                  Card placed face-down until you&apos;re ready.
                </div>
                <button
                  onClick={onTogglePause}
                  className="btn-primary"
                  style={{ width: 'auto', padding: '12px 26px', fontSize: 17 }}
                >
                  <PlayIcon size={17} />
                  <span>Resume</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 10
          }}
        >
          <TabooCard
            card={card}
            cardKey={cardKey}
            cardNumber={cardNumber}
            cardAnim={cardAnim}
            buzzPending={buzzPending}
            buzzMessage="Buzzed by Judge! Next card…"
            dragX={dragX}
            isDragging={isDragging}
            swipeDir={swipeDir}
            swipeProgress={swipeProgress}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={cancelDrag}
          />

          <div
            style={{
              textAlign: 'center',
              fontSize: 12,
              fontWeight: 800,
              color: 'var(--muted)'
            }}
          >
            ← Swipe left to Skip &nbsp;•&nbsp; Swipe right for Got It →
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
