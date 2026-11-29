import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { APP_VERSION, TEAM_PRESETS, THEMES } from '../data/cards';
import type { JudgeConnectionStatus, Team, ThemeId } from '../types';

interface SetupScreenProps {
  teams: Team[];
  selectedTheme: ThemeId;
  roundDuration: number;
  roundsPerTeam: number;
  soundOn: boolean;
  roomCode: string;
  hostStatus: JudgeConnectionStatus;
  onToggleSound: () => void;
  onAddTeam: () => void;
  onRemoveTeam: (idx: number) => void;
  onRenameTeam: (idx: number, name: string) => void;
  onSelectTheme: (theme: ThemeId) => void;
  onSelectDuration: (seconds: number) => void;
  onSelectRounds: (rounds: number) => void;
  onStartMatch: () => void;
  onOpenJudgeMode: () => void;
}

export function SetupScreen({
  teams,
  selectedTheme,
  roundDuration,
  roundsPerTeam,
  soundOn,
  roomCode,
  hostStatus,
  onToggleSound,
  onAddTeam,
  onRemoveTeam,
  onRenameTeam,
  onSelectTheme,
  onSelectDuration,
  onSelectRounds,
  onStartMatch,
  onOpenJudgeMode
}: SetupScreenProps) {
  const [showRules, setShowRules] = useState(false);
  const [showJudgePanel, setShowJudgePanel] = useState(false);
  const [qrUrl, setQrUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const judgeLink =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?judge=${roomCode}`
      : `?judge=${roomCode}`;

  useEffect(() => {
    if (!showJudgePanel) return;
    QRCode.toDataURL(judgeLink, { width: 180, margin: 1 })
      .then(setQrUrl)
      .catch(() => setQrUrl(''));
  }, [showJudgePanel, judgeLink]);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(judgeLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="stack animate-pop">
      <div className="between">
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 900, letterSpacing: '-0.02em' }}>
            🎯 Critter &amp; Wonder Taboo
          </h1>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
            Ages 6+ • Party Game • <strong>{APP_VERSION}</strong>
          </div>
        </div>
        <button className="btn-ghost" onClick={onToggleSound}>
          {soundOn ? '🔊 Sound' : '🔇 Muted'}
        </button>
      </div>

      <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
        <button
          onClick={() => setShowRules((v) => !v)}
          className="between"
          style={{ width: '100%', padding: '14px 16px', fontSize: 17, fontWeight: 900 }}
        >
          <span>📖 How to Play</span>
          <span style={{ fontSize: 14, color: 'var(--muted)' }}>
            {showRules ? 'Hide ▲' : 'Show ▼'}
          </span>
        </button>
        {showRules && (
          <div
            style={{
              padding: '14px 16px',
              borderTop: '1px solid var(--card-border)',
              fontSize: 15,
              color: 'var(--muted)',
              lineHeight: 1.5
            }}
          >
            <p style={{ margin: '0 0 8px' }}>
              1. <strong>Give clues</strong> so your team guesses the big word—WITHOUT saying any{' '}
              <strong>Don&apos;t Say</strong> words!
            </p>
            <p style={{ margin: 0 }}>
              2. Tap <strong>Got It!</strong> (+1 pt), <strong>Skip</strong> to pass, or{' '}
              <strong>Oops!</strong> (-1 pt) if you say a forbidden word.
            </p>
          </div>
        )}
      </div>

      <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
        <button
          onClick={() => setShowJudgePanel((v) => !v)}
          className="between"
          style={{ width: '100%', padding: '14px 16px', fontSize: 16, fontWeight: 900 }}
        >
          <span>⚖️ Companion Judge Phone</span>
          <span
            style={{
              fontSize: 13,
              fontWeight: 800,
              color: hostStatus === 'connected' ? 'var(--success)' : 'var(--muted)'
            }}
          >
            {hostStatus === 'connected' ? '✅ Connected' : showJudgePanel ? 'Hide ▲' : 'Pair ▼'}
          </span>
        </button>
        {showJudgePanel && (
          <div
            className="stack"
            style={{
              padding: '14px 16px',
              borderTop: '1px solid var(--card-border)',
              gap: 12,
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.4 }}>
              Scan the QR code or enter this code on a second phone to see the same card and buzz
              forbidden words:
            </div>
            <div
              className="tabular-nums"
              style={{
                fontSize: 34,
                fontWeight: 900,
                letterSpacing: '0.2em',
                color: 'var(--primary)'
              }}
            >
              {roomCode}
            </div>
            {qrUrl && (
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <img
                  src={qrUrl}
                  alt="Judge QR Code"
                  style={{
                    width: 160,
                    height: 160,
                    borderRadius: 12,
                    background: '#fff',
                    padding: 6
                  }}
                />
              </div>
            )}
            <div className="grid-2">
              <button onClick={handleCopyLink} className="btn-ghost" style={{ fontSize: 14 }}>
                {copied ? '✅ Copied!' : '🔗 Copy Link'}
              </button>
              <button onClick={onOpenJudgeMode} className="btn-ghost" style={{ fontSize: 14 }}>
                ⚖️ Join as Judge
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="panel stack" style={{ gap: 10 }}>
        <div className="between">
          <div className="label-caps">Teams ({teams.length})</div>
          {teams.length < TEAM_PRESETS.length && (
            <button
              onClick={onAddTeam}
              className="seg-btn"
              style={{ padding: '6px 12px', fontSize: 13 }}
            >
              + Add Team
            </button>
          )}
        </div>
        {teams.map((t, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 28 }}>{t.emoji}</span>
            <input
              className="team-input"
              type="text"
              maxLength={18}
              value={t.name}
              onChange={(e) => onRenameTeam(idx, e.target.value)}
              onBlur={(e) => {
                if (!e.target.value.trim()) onRenameTeam(idx, `Team ${idx + 1}`);
              }}
            />
            {teams.length > 2 && (
              <button
                onClick={() => onRemoveTeam(idx)}
                aria-label="Remove team"
                className="btn-ghost"
                style={{ padding: '10px 12px', color: 'var(--muted)' }}
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="panel stack" style={{ gap: 10 }}>
        <div className="label-caps">Choose a Theme</div>
        <div className="grid-2">
          {Object.values(THEMES).map((t) => (
            <button
              key={t.id}
              onClick={() => onSelectTheme(t.id)}
              className={`chip ${selectedTheme === t.id ? 'active' : ''} ${
                t.id === 'all' ? 'col-span-2' : ''
              }`}
            >
              <span style={{ fontSize: 20 }}>{t.emoji}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="panel stack" style={{ gap: 14 }}>
        <div className="between">
          <span className="label-caps">Timer</span>
          <div style={{ display: 'flex', gap: 6 }}>
            {[45, 60, 90].map((sec) => (
              <button
                key={sec}
                onClick={() => onSelectDuration(sec)}
                className={`seg-btn ${roundDuration === sec ? 'active' : ''}`}
              >
                {sec}s
              </button>
            ))}
          </div>
        </div>

        <div className="between">
          <span className="label-caps">Rounds / Team</span>
          <div style={{ display: 'flex', gap: 6 }}>
            {[2, 3, 4].map((r) => (
              <button
                key={r}
                onClick={() => onSelectRounds(r)}
                className={`seg-btn ${roundsPerTeam === r ? 'active' : ''}`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button onClick={onStartMatch} className="btn-primary">
        Start Game! 🚀
      </button>
    </div>
  );
}
