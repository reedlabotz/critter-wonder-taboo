import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { APP_VERSION, CARDS, TEAM_PRESETS, THEMES } from '../data/cards';
import type { JudgeConnectionStatus, Team, ThemeId } from '../types';
import { CritterBadge } from './CritterBadge';
import {
  CloseIcon,
  CopyIcon,
  HelpIcon,
  ScaleIcon,
  ShareIcon,
  VolumeOffIcon,
  VolumeOnIcon
} from './Icons';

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
  onCycleTeamEmoji: (idx: number) => void;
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
  onCycleTeamEmoji,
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

  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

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

  const handleShareLink = () => {
    if (navigator.share) {
      void navigator.share({
        title: 'Critter & Wonder Taboo — Judge Link',
        text: `Join as Judge with code ${roomCode}`,
        url: judgeLink
      }).catch(() => {});
    }
  };

  return (
    <div className="stack animate-pop">
      <div className="between">
        <div style={{ minWidth: 0 }}>
          <h1 style={{ margin: 0, fontSize: 21, fontWeight: 900, letterSpacing: '-0.02em' }}>
            Critter &amp; Wonder Taboo
          </h1>
          <div
            style={{
              fontSize: 13,
              fontStyle: 'italic',
              fontFamily: 'var(--font-display)',
              color: 'var(--muted)',
              marginTop: 1
            }}
          >
            Ages 6+ Party Game
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            className="btn-icon"
            onClick={() => setShowRules(true)}
            aria-label="How to play"
            title="How to play"
          >
            <HelpIcon />
          </button>
          <button
            className="btn-icon"
            onClick={onToggleSound}
            aria-label={soundOn ? 'Mute sound' : 'Enable sound'}
            title={soundOn ? 'Sound on' : 'Muted'}
          >
            {soundOn ? <VolumeOnIcon /> : <VolumeOffIcon />}
          </button>
        </div>
      </div>

      <div className="panel stack" style={{ gap: 10 }}>
        <div className="between">
          <div className="label-caps">Teams ({teams.length})</div>
          {teams.length < TEAM_PRESETS.length && (
            <button
              onClick={onAddTeam}
              className="seg-btn"
              style={{ padding: '5px 11px', fontSize: 13 }}
            >
              + Add Team
            </button>
          )}
        </div>
        {teams.map((t, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <CritterBadge
              emoji={t.emoji}
              size="md"
              onClick={() => onCycleTeamEmoji(idx)}
              title="Tap to change critter mascot"
            />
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
                className="btn-icon"
                style={{ width: 38, height: 38, color: 'var(--muted)' }}
              >
                <CloseIcon size={15} />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="panel stack" style={{ gap: 10 }}>
        <div className="label-caps">Deck Theme</div>
        <div className="grid-2">
          {Object.values(THEMES).map((t) => (
            <button
              key={t.id}
              onClick={() => onSelectTheme(t.id)}
              className={`chip ${selectedTheme === t.id ? 'active' : ''} ${
                t.id === 'all' ? 'col-span-2' : ''
              }`}
            >
              <span style={{ fontSize: 19 }}>{t.emoji}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="panel stack" style={{ gap: 14 }}>
        <div className="between">
          <div>
            <div className="label-caps">Round 1 Timer</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
              -15s each round (min 15s)
            </div>
          </div>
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

      <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
        <button
          onClick={() => setShowJudgePanel((v) => !v)}
          className="between"
          style={{ width: '100%', padding: '13px 16px', fontSize: 15, fontWeight: 800 }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <ScaleIcon size={17} />
            <span>Pair a Judge Phone</span>
          </span>
          <span
            style={{
              fontSize: 13,
              fontWeight: 800,
              color:
                hostStatus === 'connected'
                  ? 'var(--success)'
                  : hostStatus === 'error'
                    ? 'var(--error)'
                    : 'var(--muted)'
            }}
          >
            {hostStatus === 'connected'
              ? 'Connected'
              : hostStatus === 'error'
                ? 'Offline'
                : showJudgePanel
                  ? 'Hide ▲'
                  : 'Pair ▼'}
          </span>
        </button>
        {showJudgePanel && (
          <div
            className="stack"
            style={{
              padding: '14px 16px',
              borderTop: '1.5px solid var(--border-soft)',
              gap: 12,
              textAlign: 'center'
            }}
          >
            {hostStatus === 'error' ? (
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--error)' }}>
                Could not connect to pairing service. Check your internet connection to pair a
                second phone.
              </div>
            ) : (
              <>
                <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.45 }}>
                  Scan or enter this code on a second phone for the opposing team to watch the card
                  and buzz forbidden words.
                </div>
                <div
                  className="tabular-nums font-display"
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
                        width: 156,
                        height: 156,
                        borderRadius: 12,
                        border: '1.5px solid var(--border-soft)',
                        background: '#fff',
                        padding: 6
                      }}
                    />
                  </div>
                )}
                <div className={canShare ? 'grid-2' : ''}>
                  {canShare && (
                    <button onClick={handleShareLink} className="btn-ghost" style={{ width: '100%' }}>
                      <ShareIcon />
                      <span>Share Link</span>
                    </button>
                  )}
                  <button onClick={handleCopyLink} className="btn-ghost" style={{ width: '100%' }}>
                    <CopyIcon />
                    <span>{copied ? 'Copied!' : 'Copy Link'}</span>
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <button onClick={onStartMatch} className="btn-primary">
        Start Game
      </button>

      <button
        onClick={onOpenJudgeMode}
        className="btn-ghost"
        style={{ width: '100%', padding: 12, color: 'var(--muted)' }}
      >
        <ScaleIcon size={16} />
        <span>Join as Judge</span>
      </button>

      <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--muted)', paddingBottom: 4 }}>
        {CARDS.length.toLocaleString()} cards • {APP_VERSION}
      </div>

      {showRules && (
        <div className="modal-backdrop" onClick={() => setShowRules(false)}>
          <div className="modal-card stack" onClick={(e) => e.stopPropagation()}>
            <div className="between">
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 900 }}>How to Play</h2>
              <button
                className="btn-icon"
                onClick={() => setShowRules(false)}
                aria-label="Close rules"
              >
                <CloseIcon />
              </button>
            </div>
            <div style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.55 }}>
              <p style={{ margin: '0 0 10px' }}>
                <strong style={{ color: 'var(--ink)' }}>1. Give clues</strong> so your team guesses
                the big word—without saying any of the{' '}
                <strong style={{ color: 'var(--error)' }}>Don&apos;t Say</strong> words below it.
              </p>
              <p style={{ margin: '0 0 10px' }}>
                <strong style={{ color: 'var(--ink)' }}>2. Score the round:</strong> Swipe right
                or tap <strong style={{ color: 'var(--success)' }}>Got It!</strong> (+1 pt), swipe
                left or tap <strong>Skip</strong> to pass, or tap{' '}
                <strong style={{ color: 'var(--error)' }}>Oops!</strong> (-1 pt) if a forbidden word
                slips out.
              </p>
              <p style={{ margin: 0 }}>
                <strong style={{ color: 'var(--ink)' }}>3. Judge Phone:</strong> Pair a second
                phone so the opposing team can hold it and buzz forbidden words.
              </p>
            </div>
            <button onClick={() => setShowRules(false)} className="btn-primary">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
