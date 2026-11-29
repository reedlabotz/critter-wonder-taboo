import { useState, type CSSProperties } from 'react';
import { THEME_ACCENTS } from '../data/cards';
import type { HostSyncState, JudgeConnectionStatus } from '../types';
import { getAudioCtx } from '../utils/audio';
import {
  BellIcon,
  PauseIcon,
  ScaleIcon,
  UndoIcon,
  VolumeOffIcon,
  VolumeOnIcon
} from './Icons';

interface JudgeScreenProps {
  initialCode: string;
  status: JudgeConnectionStatus;
  errorMsg: string | null;
  syncState: HostSyncState | null;
  soundOn: boolean;
  onToggleSound: () => void;
  onConnect: (code: string) => void;
  onDisconnect: () => void;
  onBuzz: () => void;
  onOops: () => void;
  onExitJudgeMode: () => void;
}

export function JudgeScreen({
  initialCode,
  status,
  errorMsg,
  syncState,
  soundOn,
  onToggleSound,
  onConnect,
  onDisconnect,
  onBuzz,
  onOops,
  onExitJudgeMode
}: JudgeScreenProps) {
  const [codeInput, setCodeInput] = useState(initialCode);

  if (status !== 'connected' || !syncState) {
    return (
      <div className="flex-1 animate-pop" style={{ justifyContent: 'center', gap: 16 }}>
        <div className="play-card-wrap">
          <div className="play-card">
            <div className="card-body stack" style={{ padding: '24px 18px', textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--primary)' }}>
                <ScaleIcon size={40} />
              </div>
              <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>Companion Judge</h2>
              <p style={{ margin: 0, fontSize: 15, color: 'var(--muted)', lineHeight: 1.45 }}>
                Enter the 4-digit code from the main phone to watch the same card and buzz
                forbidden words.
              </p>

              <input
                className="team-input tabular-nums font-display"
                type="tel"
                inputMode="numeric"
                maxLength={4}
                placeholder="1234"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
                style={{
                  textAlign: 'center',
                  fontSize: 32,
                  fontWeight: 900,
                  letterSpacing: '0.25em',
                  padding: '14px'
                }}
              />

              {errorMsg && (
                <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--error)' }}>
                  {errorMsg}
                </div>
              )}

              <button
                onClick={() => {
                  getAudioCtx();
                  onConnect(codeInput);
                }}
                disabled={codeInput.length !== 4 || status === 'connecting'}
                className="btn-primary"
              >
                {status === 'connecting' ? 'Connecting…' : 'Connect as Judge'}
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={onExitJudgeMode}
          className="btn-ghost"
          style={{ width: '100%', padding: 14 }}
        >
          ← Back to Main Game
        </button>
      </div>
    );
  }

  if (syncState.screen === 'playing' && syncState.card) {
    const pct = Math.max(0, (syncState.timeLeft / syncState.roundDuration) * 100);
    const barColor =
      syncState.timeLeft <= 5
        ? 'var(--error)'
        : syncState.timeLeft <= 15
          ? 'var(--warning)'
          : 'var(--primary)';
    const deckAccent = THEME_ACCENTS[syncState.card.theme] ?? 'var(--primary)';

    return (
      <div className="flex-1" style={{ justifyContent: 'space-between', gap: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="between">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
              <span style={{ fontSize: 22 }}>{syncState.team.emoji}</span>
              <span className="truncate" style={{ fontSize: 16, fontWeight: 900 }}>
                {syncState.team.name}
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
                {syncState.turnPoints >= 0 ? '+' : ''}
                {syncState.turnPoints}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                onClick={onToggleSound}
                className="btn-icon"
                aria-label={soundOn ? 'Mute sound' : 'Enable sound'}
              >
                {soundOn ? <VolumeOnIcon size={16} /> : <VolumeOffIcon size={16} />}
              </button>
              <div
                className={`tabular-nums font-display ${syncState.timeLeft <= 5 ? 'animate-urgent' : ''}`}
                style={{ fontSize: 26, fontWeight: 900, minWidth: 48, textAlign: 'right' }}
              >
                {syncState.timeLeft}s
              </div>
            </div>
          </div>
          <div className="timer-track">
            <div className="timer-fill" style={{ width: `${pct}%`, backgroundColor: barColor }} />
          </div>
        </div>

        {syncState.isPaused ? (
          <div
            className="panel flex-1"
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: 12,
              borderRadius: 24
            }}
          >
            <PauseIcon size={40} />
            <div className="font-display" style={{ fontSize: 24, fontWeight: 900 }}>
              Round Paused
            </div>
            <div style={{ fontSize: 15, color: 'var(--muted)' }}>
              Waiting for the Clue Giver to resume…
            </div>
          </div>
        ) : (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div
              key={syncState.cardKey}
              className={`play-card-wrap ${syncState.buzzPending ? 'animate-shake' : 'animate-pop'}`}
            >
              <div
                className="play-card"
                style={syncState.buzzPending ? { borderColor: 'var(--error)' } : undefined}
              >
                {syncState.buzzPending && (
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
                    <span>Buzzed! Next card…</span>
                  </div>
                )}
                <div
                  className="card-body"
                  style={{ '--deck-accent': deckAccent } as CSSProperties}
                >
                  <div className="target-box">
                    <div className="target-word">{syncState.card.word}</div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div className="label-caps" style={{ color: 'var(--error)', textAlign: 'center' }}>
                      Don&apos;t Say
                    </div>
                    <div className="taboo-ledger">
                      {syncState.card.taboo.map((w) => (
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

        <div className="stack" style={{ gap: 10 }}>
          {syncState.buzzPending ? (
            <button
              onClick={() => {
                getAudioCtx();
                onOops();
              }}
              className="btn-primary"
              style={{
                background: 'var(--accent)',
                color: 'var(--accent-fg)',
                padding: '22px 16px',
                fontSize: 21
              }}
            >
              <UndoIcon size={22} />
              <span>Oops! Undo (+5s)</span>
            </button>
          ) : (
            <>
              {syncState.canUndoBuzz && (
                <button
                  onClick={() => {
                    getAudioCtx();
                    onOops();
                  }}
                  className="btn-ghost"
                  style={{
                    width: '100%',
                    padding: '13px',
                    fontSize: 15,
                    borderColor: 'var(--ink)',
                    background: 'var(--accent)',
                    color: 'var(--accent-fg)'
                  }}
                >
                  <UndoIcon size={17} />
                  <span>Oops! Undo Last Buzz (+5s)</span>
                </button>
              )}
              <button
                onClick={() => {
                  getAudioCtx();
                  onBuzz();
                }}
                disabled={syncState.isPaused}
                className="btn-primary"
                style={{
                  background: 'var(--error)',
                  color: '#fffdf7',
                  padding: '24px 16px',
                  fontSize: 24
                }}
              >
                <BellIcon size={24} />
                <span>BUZZ!</span>
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 animate-pop" style={{ justifyContent: 'space-between', gap: 14 }}>
      <div className="between">
        <div className="label-caps" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <ScaleIcon size={15} />
          <span>Judge Connected</span>
        </div>
        <button
          onClick={onToggleSound}
          className="btn-icon"
          aria-label={soundOn ? 'Mute sound' : 'Enable sound'}
        >
          {soundOn ? <VolumeOnIcon size={16} /> : <VolumeOffIcon size={16} />}
        </button>
      </div>

      <div className="play-card-wrap">
        <div className="play-card" style={{ textAlign: 'center' }}>
          <div className="card-body" style={{ padding: '26px 18px', gap: 12 }}>
            <div style={{ fontSize: 52, lineHeight: 1 }}>
              {syncState.screen === 'gameover' ? '🏆' : syncState.team.emoji}
            </div>
            <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>
              {syncState.screen === 'setup' && 'Getting Ready…'}
              {syncState.screen === 'ready' && `Up Next: ${syncState.team.name}`}
              {syncState.screen === 'summary' && 'Round Complete'}
              {syncState.screen === 'gameover' && 'Game Over!'}
            </h2>
            <p style={{ margin: 0, fontSize: 15, color: 'var(--muted)', lineHeight: 1.45 }}>
              {syncState.screen === 'ready'
                ? `Opposing team holds this phone! Round ${syncState.currentRound} of ${syncState.roundsPerTeam}.`
                : 'Scores and turn controls are managed on the main phone.'}
            </p>

            <div className="grid-2" style={{ marginTop: 6 }}>
              {syncState.teams.map((t, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '11px 12px',
                    borderRadius: 12,
                    border: '1.5px solid var(--border-soft)',
                    background: 'var(--card-inset)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 6
                  }}
                >
                  <span className="truncate" style={{ fontSize: 14, fontWeight: 800 }}>
                    {t.emoji} {t.name}
                  </span>
                  <span className="tabular-nums" style={{ fontSize: 19, fontWeight: 900 }}>
                    {t.score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          onDisconnect();
          onExitJudgeMode();
        }}
        className="btn-ghost"
        style={{ width: '100%', padding: 14 }}
      >
        Disconnect Judge
      </button>
    </div>
  );
}
