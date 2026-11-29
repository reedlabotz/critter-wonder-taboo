import type { PointerEventHandler } from 'react';
import { THEMES } from '../data/cards';
import type { Card } from '../types';
import { BellIcon, CheckIcon, SkipIcon, ThemeMotifIcon } from './Icons';

interface TabooCardProps {
  card: Card;
  cardKey: number;
  cardNumber: number;
  cardAnim: 'pop' | 'shake';
  buzzPending: boolean;
  buzzMessage: string;
  dragX?: number;
  isDragging?: boolean;
  swipeDir?: 'gotIt' | 'skip' | null;
  swipeProgress?: number;
  onPointerDown?: PointerEventHandler<HTMLDivElement>;
  onPointerMove?: PointerEventHandler<HTMLDivElement>;
  onPointerUp?: PointerEventHandler<HTMLDivElement>;
  onPointerCancel?: PointerEventHandler<HTMLDivElement>;
}

export function TabooCard({
  card,
  cardKey,
  cardNumber,
  cardAnim,
  buzzPending,
  buzzMessage,
  dragX = 0,
  isDragging = false,
  swipeDir = null,
  swipeProgress = 0,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel
}: TabooCardProps) {
  const themeLabel = THEMES[card.theme]?.label ?? card.theme;
  const isSwipeable = Boolean(onPointerDown);
  const formattedNumber = String(cardNumber).padStart(3, '0');

  return (
    <div
      key={cardKey}
      className={`play-card-wrap ${
        buzzPending ? 'animate-shake' : cardAnim === 'shake' ? 'animate-shake' : 'animate-pop'
      }`}
    >
      <div
        className="play-card"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        style={{
          ...(isSwipeable ? { touchAction: 'pan-y', cursor: 'grab' } : undefined),
          ...(dragX !== 0
            ? { transform: `translateX(${dragX}px) rotate(${(dragX * 0.045).toFixed(2)}deg)` }
            : undefined),
          ...(isSwipeable
            ? {
                transition: isDragging
                  ? 'none'
                  : 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)'
              }
            : undefined),
          borderColor: buzzPending
            ? 'var(--error)'
            : swipeDir === 'gotIt' && swipeProgress >= 1
              ? 'var(--success)'
              : swipeDir === 'skip' && swipeProgress >= 1
                ? 'var(--warning)'
                : undefined
        }}
      >
        {swipeDir && (
          <div
            className={`stamp-seal ${swipeDir === 'gotIt' ? 'is-gotit' : 'is-skip'}`}
            style={{ opacity: Math.max(0.3, swipeProgress) }}
          >
            {swipeDir === 'gotIt' ? <CheckIcon size={15} /> : <SkipIcon size={15} />}
            <span>{swipeDir === 'gotIt' ? 'Got It! +1' : 'Skip'}</span>
          </div>
        )}

        {buzzPending && (
          <div
            style={{
              background: 'var(--error)',
              color: '#fffdf7',
              borderRadius: 12,
              padding: '9px 12px',
              marginBottom: 8,
              textAlign: 'center',
              fontSize: 13,
              fontWeight: 900,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6
            }}
          >
            <BellIcon size={15} />
            <span>{buzzMessage}</span>
          </div>
        )}

        <div className="card-body">
          <div className="corner-ticks" />

          <div className="card-chapter-pill">
            <ThemeMotifIcon theme={card.theme} size={13} />
            <span>{themeLabel}</span>
          </div>

          <div className="target-box">
            <div className="card-watermark">
              <ThemeMotifIcon theme={card.theme} size={86} />
            </div>
            <div className="target-word">{card.word}</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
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

          <div
            className="tabular-nums"
            style={{
              textAlign: 'right',
              fontSize: 10.5,
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: 'var(--muted)'
            }}
          >
            No. {formattedNumber}
          </div>
        </div>
      </div>
    </div>
  );
}
