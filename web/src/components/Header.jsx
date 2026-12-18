import React, { useState } from 'react';
import { Copy, Check, LogOut, Sun, Moon, Phone, PhoneCall, PhoneOff, Mic, MicOff } from 'lucide-react';
import BetweenLogo from './BetweenLogo';
import { playClickSound } from '../utils/audio';

export default function Header({ 
  roomCode = '', 
  connectionStatus = 'IDLE', 
  isHost = false, 
  hostName = 'Partner 1',
  guestName = 'Partner 2',
  currentCardNumber = 1,
  totalCards = 20,
  onExit,
  isSessionActive = false,
  theme = 'tabletop',
  onToggleTheme,
  onShowToast,
  callState = 'IDLE',
  isMuted = false,
  callDuration = 0,
  onStartCall,
  onEndCall,
  onToggleMute
}) {
  const [copied, setCopied] = useState(false);

  const formatCallDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleCopyLink = () => {
    playClickSound();
    const url = `${window.location.origin}${window.location.pathname}?room=${roomCode}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
      onShowToast?.('Invite link copied! Share it with your partner 💌');
    }).catch(() => {
      prompt('Copy invite link:', url);
    });
  };

  return (
    <header style={{
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '6px',
      padding: '4px 0 8px',
      userSelect: 'none'
    }}>
      {/* Left: Brand Identity or Compact Leave Pill */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
        {isSessionActive ? (
          <button
            type="button"
            className="header-status-pill"
            onClick={() => {
              playClickSound();
              if (window.confirm('Leave current session and return to the game menu?')) {
                onExit?.();
              }
            }}
            aria-label="Leave session"
            title="Leave current session"
            style={{
              cursor: 'pointer',
              padding: '0 13px'
            }}
          >
            <LogOut size={14} strokeWidth={2.5} color="var(--color-ember)" />
            <span className="header-btn-label" style={{ fontWeight: '700' }}>Leave</span>
          </button>
        ) : (
          <div
            onClick={() => {
              playClickSound();
              onExit?.();
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '9px',
              cursor: 'pointer'
            }}
            title="Between - Tabletop Connection Game"
          >
            <BetweenLogo size={34} />
            <div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '17px',
                fontWeight: '800',
                letterSpacing: '-0.025em',
                lineHeight: 1.05,
                color: 'var(--color-ink)'
              }}>
                Between
              </div>
              <div style={{
                fontSize: '10px',
                fontWeight: '700',
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
                color: 'var(--color-muted)'
              }}>
                Tabletop Deck
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Center: Compact Session Status Pill + Equal-Height Call Control */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0, justifyContent: 'center', flexWrap: 'wrap' }}>
        {isSessionActive && (
          <div className="header-status-pill" style={{ padding: roomCode ? '0 4px 0 12px' : '0 12px' }}>
            {connectionStatus === 'CONNECTED' && (
              <>
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#387B6A', flexShrink: 0 }} />
                <span className="hide-on-compact" style={{ fontWeight: '700', fontSize: '12px', maxWidth: '108px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {isHost ? `${hostName} ↔ ${guestName}` : `${guestName} ↔ ${hostName}`}
                </span>
                <span className="hide-on-compact" style={{ opacity: 0.25 }}>|</span>
              </>
            )}
            <span className="tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: '800', letterSpacing: '0.03em' }}>
              {String(currentCardNumber).padStart(2, '0')}/{String(totalCards).padStart(2, '0')}
            </span>
            {roomCode && (
              <>
                <span style={{ opacity: 0.25 }}>|</span>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  style={{
                    background: 'none',
                    border: 'none',
                    minHeight: '44px',
                    minWidth: '44px',
                    padding: '0 8px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '5px',
                    cursor: 'pointer',
                    color: 'inherit',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11.5px',
                    fontWeight: '700',
                    letterSpacing: '0.05em',
                    borderRadius: '9999px'
                  }}
                  title="Tap to copy room code & invite link"
                >
                  <span>{roomCode}</span>
                  {copied ? <Check size={12} strokeWidth={2.6} color="#387B6A" /> : <Copy size={12} strokeWidth={2.2} />}
                </button>
              </>
            )}
          </div>
        )}

        {/* Optional Voice Call Button / In-Call Bar (exact 40px uniform pill height) */}
        {isSessionActive && connectionStatus === 'CONNECTED' && (
          <>
            {callState === 'IDLE' && (
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  onStartCall?.();
                }}
                className="header-status-pill header-call-btn"
                style={{ cursor: 'pointer', padding: '0 13px', gap: '5px' }}
                title="Start optional voice call with your partner"
              >
                <Phone size={13} strokeWidth={2.5} />
                <span style={{ fontWeight: '800' }}>Call</span>
              </button>
            )}

            {callState === 'CALLING' && (
              <div
                className="header-status-pill"
                style={{
                  padding: '0 12px',
                  gap: '6px',
                  color: 'var(--color-ember)',
                  borderColor: 'var(--color-ember)',
                  animation: 'pulseCall 1.8s infinite ease-in-out'
                }}
              >
                <PhoneCall size={13} strokeWidth={2.4} />
                <span style={{ fontWeight: '800' }}>Calling...</span>
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    onEndCall?.();
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-ink)',
                    cursor: 'pointer',
                    padding: '4px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    lineHeight: 1
                  }}
                  title="Cancel call"
                >
                  ✕
                </button>
              </div>
            )}

            {callState === 'CONNECTED' && (
              <div
                className="header-status-pill header-call-btn"
                style={{
                  padding: '0 8px 0 11px',
                  gap: '6px'
                }}
              >
                <span style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: '#387B6A',
                  boxShadow: '0 0 6px rgba(56, 123, 106, 0.6)',
                  animation: 'pulseDot 1.5s infinite ease-in-out'
                }} />

                <span className="tabular-nums" style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: '800',
                  fontSize: '11.5px'
                }}>
                  {formatCallDuration(callDuration)}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    onToggleMute?.();
                  }}
                  style={{
                    background: isMuted ? '#D94E34' : 'var(--color-surface)',
                    border: '1.5px solid currentColor',
                    borderRadius: '50%',
                    width: '26px',
                    height: '26px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: isMuted ? '#FFFFFF' : 'var(--color-ink)',
                    padding: 0
                  }}
                  title={isMuted ? 'Unmute microphone' : 'Mute microphone'}
                >
                  {isMuted ? <MicOff size={12} strokeWidth={2.4} /> : <Mic size={12} strokeWidth={2.4} />}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    onEndCall?.();
                  }}
                  style={{
                    background: '#D94E34',
                    border: 'none',
                    borderRadius: '50%',
                    width: '26px',
                    height: '26px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: '#FFFFFF',
                    padding: 0
                  }}
                  title="End voice call"
                >
                  <PhoneOff size={12} strokeWidth={2.4} />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Right Controls: Light / Dark Mode Tabletop Theme */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
        {/* Tabletop Day (Risograph) vs Candlelight Velvet Evening */}
        <button
          className="header-status-pill"
          onClick={() => {
            playClickSound();
            onToggleTheme?.();
          }}
          aria-label={theme === 'candlelight' ? 'Switch to Daylight Tabletop Mode' : 'Switch to Candlelight Night Mode'}
          title={theme === 'candlelight' ? 'Candlelight Mode active · Click for Daylight Mode' : 'Daylight Mode active · Click for Candlelight Night Mode'}
          style={{
            minWidth: '44px',
            minHeight: '44px',
            width: '44px',
            height: '44px',
            padding: 0,
            justifyContent: 'center',
            cursor: 'pointer',
            color: theme === 'candlelight' ? '#E5A93C' : 'var(--color-ink)',
            transitionProperty: 'transform, background-color, border-color',
            transitionDuration: '180ms'
          }}
        >
          {theme === 'candlelight' ? (
            <Sun size={17} strokeWidth={2.4} />
          ) : (
            <Moon size={17} strokeWidth={2.4} />
          )}
        </button>
      </div>
    </header>
  );
}
