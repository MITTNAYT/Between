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
              minHeight: '40px',
              padding: '6px 12px',
              transitionProperty: 'transform, background-color',
              transitionDuration: '150ms'
            }}
          >
            <LogOut size={14} strokeWidth={2.4} color="#D94E34" />
            <span className="header-btn-label">Leave</span>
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

      {/* Center: Compact Option-3 Session Status Pill (Partners ↔ Counter · Room · Call) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0, justifyContent: 'center', flexWrap: 'wrap' }}>
        {isSessionActive && (
          <div className="header-status-pill" style={{ minHeight: '40px', padding: '5px 12px', gap: '8px' }}>
            {connectionStatus === 'CONNECTED' && (
              <>
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#387B6A', flexShrink: 0 }} />
                <span style={{ fontWeight: '700', fontSize: '12px', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {isHost ? `${hostName} ↔ ${guestName}` : `${guestName} ↔ ${hostName}`}
                </span>
                <span style={{ opacity: 0.25 }}>|</span>
              </>
            )}
            <span className="tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', fontWeight: '700', letterSpacing: '0.04em' }}>
              {String(currentCardNumber).padStart(2, '0')}/{String(totalCards).padStart(2, '0')}
            </span>
            {roomCode && (
              <>
                <span className="room-pill-label" style={{ opacity: 0.25 }}>|</span>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="room-pill-label"
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    cursor: 'pointer',
                    color: 'inherit',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    fontWeight: '700',
                    letterSpacing: '0.06em'
                  }}
                  title="Click to copy room code & invite link"
                >
                  <span>{roomCode}</span>
                  {copied ? <Check size={11} strokeWidth={2.6} color="#387B6A" /> : <Copy size={11} strokeWidth={2.2} />}
                </button>
              </>
            )}
          </div>
        )}

        {/* Optional Voice Call Button / In-Call Bar (shown when in session and connected) */}
        {isSessionActive && connectionStatus === 'CONNECTED' && (
          <>
            {callState === 'IDLE' && (
              <button
                onClick={() => {
                  playClickSound();
                  onStartCall?.();
                }}
                className="card-label-sticker"
                style={{
                  fontSize: '11px',
                  padding: '4px 10px',
                  background: '#FFFFFF',
                  color: '#1C1917',
                  cursor: 'pointer',
                  gap: '5px',
                  border: '1px solid rgba(56, 123, 106, 0.4)',
                  boxShadow: 'var(--shadow-sm)'
                }}
                title="Start optional voice call with your partner"
              >
                <Phone size={12} strokeWidth={2.4} color="#387B6A" />
                <span style={{ fontWeight: '700', color: '#387B6A' }}>Call</span>
              </button>
            )}

            {callState === 'CALLING' && (
              <div
                className="card-label-sticker"
                style={{
                  fontSize: '11px',
                  padding: '4px 10px',
                  background: '#FFF5F2',
                  color: '#D94E34',
                  gap: '6px',
                  border: '1px solid rgba(217, 78, 52, 0.4)',
                  animation: 'pulseCall 1.8s infinite ease-in-out'
                }}
              >
                <PhoneCall size={12} strokeWidth={2.4} color="#D94E34" />
                <span style={{ fontWeight: '700' }}>Calling...</span>
                <button
                  onClick={() => {
                    playClickSound();
                    onEndCall?.();
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#8C8278',
                    cursor: 'pointer',
                    padding: '0 2px',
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
                className="card-label-sticker"
                style={{
                  fontSize: '11px',
                  padding: '3px 8px',
                  background: '#F0F9F5',
                  color: '#1C1917',
                  gap: '6px',
                  border: '1.2px solid rgba(56, 123, 106, 0.5)',
                  boxShadow: 'var(--shadow-sm)'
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
                  fontWeight: '700',
                  fontSize: '11px',
                  color: '#387B6A'
                }}>
                  {formatCallDuration(callDuration)}
                </span>

                <button
                  onClick={() => {
                    playClickSound();
                    onToggleMute?.();
                  }}
                  style={{
                    background: isMuted ? '#FFF0ED' : '#FFFFFF',
                    border: '1px solid rgba(0, 0, 0, 0.12)',
                    borderRadius: '50%',
                    width: '24px',
                    height: '24px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: isMuted ? '#D94E34' : '#1C1917',
                    padding: 0
                  }}
                  title={isMuted ? 'Unmute microphone' : 'Mute microphone'}
                >
                  {isMuted ? <MicOff size={11} strokeWidth={2.4} /> : <Mic size={11} strokeWidth={2.4} />}
                </button>

                <button
                  onClick={() => {
                    playClickSound();
                    onEndCall?.();
                  }}
                  style={{
                    background: '#D94E34',
                    border: 'none',
                    borderRadius: '50%',
                    width: '24px',
                    height: '24px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: '#FFFFFF',
                    padding: 0
                  }}
                  title="End voice call"
                >
                  <PhoneOff size={11} strokeWidth={2.4} />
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
            minWidth: '40px',
            minHeight: '40px',
            width: '40px',
            height: '40px',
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
