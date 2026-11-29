import { useState } from 'react';
import type { HostSyncState, JudgeConnectionStatus } from '../types';
import { getAudioCtx } from '../utils/audio';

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
        <div className="panel stack" style={{ padding: '24px 20px', borderRadius: 24, textAlign: 'center' }}>
          <div style={{ fontSize: 52 }}>⚖️</div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>Companion Judge</h2>
          <p style={{ margin: 0, fontSize: 15, color: 'var(--muted)', lineHeight: 1.4 }}>
            Enter the 4-digit code shown on the main phone to see the same card and buzz forbidden words.
          </p>

          <input
            className="team-input tabular-nums"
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
            <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--error)' }}>{errorMsg}</div>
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

    return (
      <div className="flex-1" style={{ justifyContent: 'space-between', gap: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="between">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
              <span style={{ fontSize: 22 }}>{syncState.team.emoji}</span>
              <span className="truncate" style={{ fontSize: 16, fontWeight: 800 }}>
                {syncState.team.name}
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
                {syncState.turnPoints >= 0 ? '+' : ''}
                {syncState.turnPoints}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                onClick={onToggleSound}
                className="btn-ghost"
                style={{ padding: '6px 10px', fontSize: 14 }}
              >
                {soundOn ? '🔊' : '🔇'}
              </button>
              <div
                className={`tabular-nums ${syncState.timeLeft <= 5 ? 'animate-urgent' : ''}`}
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
            <div style={{ fontSize: 52 }}>⏸️</div>
            <div style={{ fontSize: 24, fontWeight: 900 }}>Game Paused</div>
            <div style={{ fontSize: 15, color: 'var(--muted)' }}>
              Waiting for the main phone to resume…
            </div>
          </div>
        ) : (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div
              key={syncState.cardKey}
              className={`play-card ${syncState.buzzPending ? 'animate-shake' : 'animate-pop'}`}
              style={syncState.buzzPending ? { borderColor: 'var(--error)', borderWidth: 3 } : undefined}
            >
              {syncState.buzzPending && (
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
                  🚨 BUZZED! Next card in 2s…
                </div>
              )}
              <div className="card-body">
                <div className="target-box">
                  <div className="target-word">{syncState.card.word}</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div className="label-caps" style={{ color: 'var(--error)', textAlign: 'center' }}>
                    Don&apos;t Say
                  </div>
                  <div className="taboo-list">
                    {syncState.card.taboo.map((w) => (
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

        <div className="stack" style={{ gap: 10 }}>
          {syncState.buzzPending ? (
            <button
              onClick={() => {
                getAudioCtx();
                onOops();
              }}
              className="btn-primary"
              style={{ background: 'var(--warning)', padding: '22px 16px', fontSize: 22 }}
            >
              ↩️ Oops! Undo (+5s)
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
                    padding: '14px',
                    fontSize: 16,
                    borderColor: 'var(--warning)',
                    color: 'var(--warning)'
                  }}
                >
                  ↩️ Oops! Undo Last Buzz (+5s)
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
                  padding: '24px 16px',
                  fontSize: 24,
                  boxShadow: '0 6px 18px rgba(220, 38, 38, 0.3)'
                }}
              >
                🚨 BUZZ!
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
        <div className="label-caps">⚖️ Judge Connected</div>
        <button onClick={onToggleSound} className="btn-ghost" style={{ padding: '6px 10px' }}>
          {soundOn ? '🔊 Sound' : '🔇 Muted'}
        </button>
      </div>

      <div className="panel" style={{ textAlign: 'center', padding: '28px 20px', borderRadius: 24 }}>
        <div style={{ fontSize: 52, marginBottom: 8 }}>
          {syncState.screen === 'gameover' ? '🏆' : syncState.team.emoji}
        </div>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>
          {syncState.screen === 'setup' && 'Setting Up Game…'}
          {syncState.screen === 'ready' && `Up Next: ${syncState.team.name}`}
          {syncState.screen === 'summary' && `Round Complete!`}
          {syncState.screen === 'gameover' && 'Game Over!'}
        </h2>
        <p style={{ margin: '8px 0 18px', fontSize: 15, color: 'var(--muted)' }}>
          {syncState.screen === 'ready'
            ? `Round ${syncState.currentRound} of ${syncState.roundsPerTeam} — waiting for Clue Giver to start.`
            : 'Controlled from the main phone.'}
        </p>

        <div className="grid-2">
          {syncState.teams.map((t, idx) => (
            <div
              key={idx}
              style={{
                padding: 12,
                borderRadius: 14,
                border: '1px solid var(--card-border)',
                background: 'var(--bg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 6
              }}
            >
              <span className="truncate" style={{ fontSize: 15, fontWeight: 800 }}>
                {t.emoji} {t.name}
              </span>
              <span className="tabular-nums" style={{ fontSize: 20, fontWeight: 900 }}>
                {t.score}
              </span>
            </div>
          ))}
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
