import React, { useState, useEffect } from 'react';
import { Heart, Users, Compass, QrCode, Sparkles, ShieldCheck, Copy, Check, ArrowRight, Radio, Shuffle, User, Home, ChevronLeft } from 'lucide-react';
import QRCode from 'qrcode';
import { RELATIONSHIP_TYPES, SESSION_LENGTHS } from '../utils/engine';
import { playClickSound } from '../utils/audio';
import { generateRandomCode } from '../utils/peer';
import { CozyCoffeeCupsIllustration, CandleFlameIllustration, ClinkingGlassesIllustration } from './CardMascots';

const REL_ICONS = {
  COUPLE: Heart,
  FRIEND: Users,
  JUST_MET: Compass
};

export default function LobbyScreen({
  onCreateRoom,
  onJoinRoom,
  initialRoomCode = '',
  isWaitingForGuest = false,
  connectionStatus = 'IDLE',
  isHost = false,
  errorMessage = '',
  onCancelRoom,
  roomCode = '',
  isConnected = false,
  onStartSession,
  peerName = '',
  myName = 'Partner 1',
  onOpenLegal
}) {
  // Mode: 'CREATE' | 'JOIN'
  const [mode, setMode] = useState(initialRoomCode ? 'JOIN' : 'CREATE');
  const [selectedRel, setSelectedRel] = useState('COUPLE');
  const [selectedLength, setSelectedLength] = useState('TWENTY_CARDS');
  const [joinCodeInput, setJoinCodeInput] = useState(initialRoomCode);
  const [copiedLink, setCopiedLink] = useState(false);

  // Player Name
  const [userNameInput, setUserNameInput] = useState(() => localStorage.getItem('between_user_name') || '');

  // QR Code
  const [showQrCode, setShowQrCode] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');

  // Random 5-character Room Code for host
  const [randomRoomCode, setRandomRoomCode] = useState(() => generateRandomCode(5));

  useEffect(() => {
    if (initialRoomCode) {
      setMode('JOIN');
      setJoinCodeInput(initialRoomCode);
    }
  }, [initialRoomCode]);

  useEffect(() => {
    if (roomCode) {
      const url = `${window.location.origin}${window.location.pathname}?room=${roomCode}`;
      QRCode.toDataURL(url, {
        margin: 1,
        width: 240,
        color: { dark: '#1C1917', light: '#FFFFFF' }
      }).then(urlData => {
        setQrDataUrl(urlData);
      }).catch(err => console.warn('QR code generation error:', err));
    } else {
      setQrDataUrl('');
    }
  }, [roomCode]);

  const handleCopyInviteLink = () => {
    playClickSound();
    const url = `${window.location.origin}${window.location.pathname}?room=${roomCode}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2400);
    }).catch(() => prompt('Copy invite link:', url));
  };

  const handleCreateRoomSubmit = (e) => {
    if (e) e.preventDefault();
    playClickSound();
    const myName = userNameInput.trim() || 'Partner 1';
    localStorage.setItem('between_user_name', myName);
    onCreateRoom({
      relationshipType: selectedRel,
      sessionLength: selectedLength,
      roomCode: randomRoomCode,
      userName: myName
    });
  };

  const handleJoinRoomSubmit = (e) => {
    if (e) e.preventDefault();
    if (!joinCodeInput.trim()) return;
    playClickSound();
    const myName = userNameInput.trim() || 'Partner 2';
    localStorage.setItem('between_user_name', myName);
    onJoinRoom({
      roomCode: joinCodeInput.trim().toUpperCase(),
      userName: myName
    });
  };

  return (
    <div style={{
      width: '100%',
      maxWidth: '460px',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      paddingBottom: '16px',
      animation: 'fadeIn 0.3s ease-out',
      userSelect: 'none'
    }}>
      {/* Tabletop Box Header */}
      <div style={{ textAlign: 'center', padding: '0' }}>
        <div className="card-label-sticker" style={{ margin: '0 auto 6px', gap: '6px' }}>
          <span>★ Tabletop Edition</span>
        </div>
        <h1 style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 'clamp(21px, 5.2vw, 27px)',
          fontWeight: '800',
          letterSpacing: '-0.02em',
          color: 'var(--color-ink)',
          lineHeight: '1.2',
          margin: '0 0 4px'
        }}>
          A Tabletop Game for Two
        </h1>
        <p style={{
          fontSize: '13px',
          color: 'var(--color-body)',
          lineHeight: '1.4',
          maxWidth: '380px',
          margin: '0 auto 6px'
        }}>
          Thought-provoking questions, tailored follow-ups, and helpful answering clues.
        </p>

        {/* Visual Tabletop Card Preview Fan matching the German reference photo */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          margin: '0 auto',
          padding: '2px 0',
          transform: 'scale(0.92)',
          transformOrigin: 'center center',
          userSelect: 'none'
        }}>
          {/* Card 1: Connection (Cozy Coffee Cups) */}
          <div style={{
            width: '74px',
            height: '104px',
            background: '#FFFFFF',
            borderRadius: '10px',
            padding: '4px',
            border: '1.5px solid #1C1917',
            boxShadow: '-2px 3px 0 #1C1917, 0 8px 18px rgba(28, 25, 23, 0.12)',
            transform: 'rotate(-9deg) translateY(4px)',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{
              background: '#A8CEEB',
              borderRadius: '6px',
              border: '1px solid #1C1917',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '4px 2px'
            }}>
              <div style={{ alignSelf: 'flex-start', width: '12px', height: '12px', borderRadius: '50%', background: '#1C1917', color: '#FFF', fontSize: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>★</div>
              <CozyCoffeeCupsIllustration size={38} />
              <div style={{ background: '#FFF', color: '#1C1917', border: '1px solid #1C1917', fontSize: '6px', fontWeight: '800', padding: '1px 3px', borderRadius: '2px', textTransform: 'uppercase' }}>CONNECTION</div>
            </div>
          </div>

          {/* Card 2: Intimacy (Candle Flame) */}
          <div style={{
            width: '84px',
            height: '118px',
            background: '#FFFFFF',
            borderRadius: '12px',
            padding: '5px',
            border: '1.5px solid #1C1917',
            boxShadow: '0 4px 0 #1C1917, 0 12px 24px rgba(28, 25, 23, 0.16)',
            transform: 'translateY(-4px)',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{
              background: '#F7D277',
              borderRadius: '7px',
              border: '1px solid #1C1917',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '5px 3px'
            }}>
              <div style={{ alignSelf: 'flex-start', width: '14px', height: '14px', borderRadius: '50%', background: '#1C1917', color: '#FFF', fontSize: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>★</div>
              <CandleFlameIllustration size={48} />
              <div style={{ background: '#FFF', color: '#1C1917', border: '1px solid #1C1917', fontSize: '7px', fontWeight: '800', padding: '1px 4px', borderRadius: '2px', textTransform: 'uppercase' }}>INTIMACY</div>
            </div>
          </div>

          {/* Card 3: Chemistry (Clinking Glasses) */}
          <div style={{
            width: '74px',
            height: '104px',
            background: '#FFFFFF',
            borderRadius: '10px',
            padding: '4px',
            border: '1.5px solid #1C1917',
            boxShadow: '2px 3px 0 #1C1917, 0 8px 18px rgba(28, 25, 23, 0.12)',
            transform: 'rotate(9deg) translateY(4px)',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{
              background: '#F5B7AB',
              borderRadius: '6px',
              border: '1px solid #1C1917',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '4px 2px'
            }}>
              <div style={{ alignSelf: 'flex-start', width: '12px', height: '12px', borderRadius: '50%', background: '#1C1917', color: '#FFF', fontSize: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>★</div>
              <ClinkingGlassesIllustration size={38} />
              <div style={{ background: '#FFF', color: '#1C1917', border: '1px solid #1C1917', fontSize: '6px', fontWeight: '800', padding: '1px 3px', borderRadius: '2px', textTransform: 'uppercase' }}>CHEMISTRY</div>
            </div>
          </div>
        </div>
      </div>

      {/* 1. ERROR STATE */}
      {(errorMessage || connectionStatus === 'ERROR') ? (
        <div className="editorial-card" style={{ padding: '24px 20px', textAlign: 'center' }}>
          <div style={{
            width: '54px',
            height: '54px',
            borderRadius: '50%',
            background: 'rgba(217, 78, 52, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
            color: 'var(--color-ember)'
          }}>
            <ShieldCheck size={26} strokeWidth={2.4} />
          </div>
          <h2 style={{ fontSize: '18px', fontWeight: '800', margin: '0 0 6px', color: 'var(--color-ink)' }}>
            Connection Failed
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--color-body)', margin: '0 0 16px' }}>
            {errorMessage || 'Could not connect to room. Check code and partner connection.'}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button
              onClick={() => onCancelRoom?.()}
              className="btn-primary"
              style={{ width: '100%', padding: '12px', minHeight: '44px' }}
            >
              Return to Menu
            </button>
          </div>
        </div>
      ) : (!isHost && connectionStatus === 'CONNECTING') ? (
        /* 2. GUEST CONNECTING STATE */
        <div className="editorial-card" style={{ padding: '32px 20px', textAlign: 'center' }}>
          <div style={{
            width: '54px',
            height: '54px',
            borderRadius: '50%',
            background: 'rgba(229, 169, 60, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
            color: 'var(--color-gold)'
          }}>
            <Radio size={26} strokeWidth={2.4} className="audio-bar" />
          </div>
          <h2 style={{ fontSize: '18px', fontWeight: '800', margin: '0 0 6px', color: 'var(--color-ink)' }}>
            Connecting to Room {roomCode}...
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--color-body)', margin: '0 0 16px' }}>
            Synchronizing cards with your partner...
          </p>
          <button
            onClick={() => onCancelRoom?.()}
            className="btn-secondary"
            style={{ width: '100%', padding: '10px', minHeight: '44px' }}
          >
            Cancel
          </button>
        </div>
      ) : (!isHost && isConnected) ? (
        /* 3. GUEST CONNECTED WAITING FOR HOST */
        <div className="editorial-card" style={{ padding: '32px 20px', textAlign: 'center' }}>
          <div style={{
            width: '54px',
            height: '54px',
            borderRadius: '50%',
            background: 'rgba(56, 123, 106, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
            color: 'var(--color-sage)'
          }}>
            <Sparkles size={26} strokeWidth={2.4} />
          </div>
          <h2 style={{ fontSize: '18px', fontWeight: '800', margin: '0 0 6px', color: 'var(--color-ink)' }}>
            Connected with {peerName || 'Host'}!
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--color-body)', margin: '0 0 16px' }}>
            Both screens are synchronized. Waiting for {peerName || 'host'} to deal the first card...
          </p>
          <button
            onClick={() => onCancelRoom?.()}
            className="btn-secondary"
            style={{ width: '100%', padding: '10px', minHeight: '44px' }}
          >
            Leave Room
          </button>
        </div>
      ) : isWaitingForGuest ? (
        /* 4. HOST WAITING ROOM */
        <div className="editorial-card" style={{ padding: '24px 20px', textAlign: 'center' }}>
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: '50%',
            background: isConnected ? 'rgba(56, 123, 106, 0.12)' : 'rgba(217, 78, 52, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 10px',
            color: isConnected ? 'var(--color-sage)' : 'var(--color-ember)'
          }}>
            {isConnected ? <Sparkles size={24} strokeWidth={2.4} /> : <Radio size={24} strokeWidth={2.4} />}
          </div>

          <h2 style={{ fontSize: '18px', fontWeight: '800', margin: '0 0 4px', color: 'var(--color-ink)' }}>
            {isConnected ? `${peerName || 'Partner'} is Ready!` : 'Room Created'}
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--color-body)', margin: '0 0 14px' }}>
            {isConnected ? 'Both screens are linked. Tap below to deal the deck!' : 'Share this 5-letter room code with your partner:'}
          </p>

          {/* Live Partner Presence Readout */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            padding: '5px 12px',
            borderRadius: '9999px',
            marginBottom: '12px',
            background: isConnected ? 'rgba(56, 123, 106, 0.14)' : 'rgba(138, 88, 11, 0.12)',
            border: `1.5px solid ${isConnected ? '#387B6A' : 'var(--color-gold-text)'}`,
            color: isConnected ? '#276756' : 'var(--color-gold-text)',
            fontSize: '12px',
            fontWeight: '800'
          }}>
            <span style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: isConnected ? '#387B6A' : 'var(--color-gold)',
              animation: isConnected ? 'none' : 'pulseDot 1.4s infinite ease-in-out'
            }} />
            <span>
              {isConnected
                ? `${peerName || 'Partner'} joined (2/2 Ready)`
                : 'Waiting for partner (1/2 in room)...'
              }
            </span>
          </div>

          {/* Large Room Code Token */}
          <div style={{
            background: 'var(--color-surface-subtle)',
            border: '2px dashed var(--color-border)',
            borderRadius: '14px',
            padding: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '14px'
          }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '28px',
              fontWeight: '900',
              letterSpacing: '0.14em',
              color: 'var(--color-ink)'
            }}>
              {roomCode}
            </span>
            <button
              type="button"
              onClick={handleCopyInviteLink}
              className="btn-secondary"
              style={{ minHeight: '44px', padding: '0 16px', gap: '6px', fontSize: '12.5px' }}
            >
              {copiedLink ? <Check size={13} strokeWidth={2.6} color="#387B6A" /> : <Copy size={13} strokeWidth={2.2} />}
              <span>{copiedLink ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* QR Code Toggle */}
          {qrDataUrl && (
            <div style={{ marginBottom: '12px' }}>
              <button
                type="button"
                onClick={() => { playClickSound(); setShowQrCode(!showQrCode); }}
                style={{
                  background: 'none',
                  border: 'none',
                  borderRadius: '9999px',
                  minHeight: '44px',
                  padding: '0 16px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: '800',
                  color: 'var(--color-ember-text)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <QrCode size={15} strokeWidth={2.4} />
                <span>{showQrCode ? 'Hide QR Code' : 'Show Camera QR Code'}</span>
              </button>
              {showQrCode && (
                <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'center' }}>
                  <img src={qrDataUrl} alt="Scan to join" style={{ width: '130px', height: '130px', borderRadius: '8px' }} />
                </div>
              )}
            </div>
          )}

          {/* Primary Action Button */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button
              type="button"
              onClick={() => {
                playClickSound();
                onStartSession();
              }}
              className="btn-primary"
              style={{ width: '100%', padding: '12px 16px', minHeight: '48px', fontSize: '14.5px', fontWeight: '800' }}
            >
              <span>{isConnected ? `Deal Cards with ${peerName}` : 'Deal Deck & Start'}</span>
              <ArrowRight size={16} strokeWidth={2.4} />
            </button>
            {!isConnected && (
              <p style={{ fontSize: '11.5px', color: 'var(--color-muted)', margin: '2px 0 4px' }}>
                You can start dealing now — your partner can join any time using code {roomCode}.
              </p>
            )}
            <button
              type="button"
              onClick={() => onCancelRoom?.()}
              className="btn-secondary"
              style={{ width: '100%', padding: '10px 16px', minHeight: '44px', fontSize: '13px' }}
            >
              Cancel & Return Home
            </button>
          </div>
        </div>
      ) : (
        /* 5. MAIN CLEAN MENU */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Segmented Mode Switcher: 2 Clear Options */}
          <div style={{
            display: 'flex',
            background: 'var(--color-surface-subtle)',
            padding: '4px',
            borderRadius: 'var(--radius-pill)',
            border: '1.5px solid var(--color-border)',
            gap: '4px'
          }}>
            <button
              type="button"
              onClick={() => { playClickSound(); setMode('CREATE'); }}
              style={{
                flex: 1,
                minHeight: '44px',
                padding: '8px 16px',
                borderRadius: 'var(--radius-pill)',
                border: mode === 'CREATE' ? '1.5px solid var(--color-ink)' : '1.5px solid transparent',
                background: mode === 'CREATE' ? 'var(--color-surface)' : 'transparent',
                color: mode === 'CREATE' ? 'var(--color-ink)' : 'var(--color-body)',
                fontWeight: mode === 'CREATE' ? '800' : '700',
                fontSize: '13.5px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                boxShadow: mode === 'CREATE' ? '2px 2px 0 var(--color-ink)' : 'none',
                transition: 'background-color 160ms ease, color 160ms ease, border-color 160ms ease, box-shadow 160ms ease'
              }}
            >
              <Users size={15} strokeWidth={2.4} />
              <span>Create Room</span>
            </button>

            <button
              type="button"
              onClick={() => { playClickSound(); setMode('JOIN'); }}
              style={{
                flex: 1,
                minHeight: '44px',
                padding: '8px 16px',
                borderRadius: 'var(--radius-pill)',
                border: mode === 'JOIN' ? '1.5px solid var(--color-ink)' : '1.5px solid transparent',
                background: mode === 'JOIN' ? 'var(--color-surface)' : 'transparent',
                color: mode === 'JOIN' ? 'var(--color-ink)' : 'var(--color-body)',
                fontWeight: mode === 'JOIN' ? '800' : '700',
                fontSize: '13.5px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                boxShadow: mode === 'JOIN' ? '2px 2px 0 var(--color-ink)' : 'none',
                transition: 'background-color 160ms ease, color 160ms ease, border-color 160ms ease, box-shadow 160ms ease'
              }}
            >
              <Radio size={15} strokeWidth={2.4} />
              <span>Join Room</span>
            </button>
          </div>

          {/* Card Container for Configuration */}
          <div className="editorial-card" style={{ padding: '16px 16px' }}>
            {/* 1. Player Names */}
            {mode === 'CREATE' ? (
              <div style={{ marginBottom: '12px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '11px',
                  fontWeight: '800',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: 'var(--color-muted)',
                  marginBottom: '6px'
                }}>
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  maxLength={20}
                  value={userNameInput}
                  onChange={(e) => setUserNameInput(e.target.value)}
                  placeholder="Defaults to Partner 1"
                  style={{
                    width: '100%',
                    minHeight: '46px',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    border: '1.5px solid var(--color-border)',
                    background: 'var(--color-surface-subtle)',
                    fontSize: '14px',
                    fontWeight: '700',
                    color: 'var(--color-ink)',
                    outline: 'none'
                  }}
                />
              </div>
            ) : (
              /* JOIN TAB INPUTS */
              <div style={{ marginBottom: '12px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '11px',
                      fontWeight: '800',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: 'var(--color-muted)',
                      marginBottom: '6px'
                    }}>
                      Your Name (Optional)
                    </label>
                    <input
                      type="text"
                      maxLength={20}
                      value={userNameInput}
                      onChange={(e) => setUserNameInput(e.target.value)}
                      placeholder="Partner 2"
                      style={{
                        width: '100%',
                        minHeight: '46px',
                        padding: '10px 12px',
                        borderRadius: '10px',
                        border: '1.5px solid var(--color-border)',
                        background: 'var(--color-surface-subtle)',
                        fontSize: '14px',
                        fontWeight: '700',
                        color: 'var(--color-ink)',
                        outline: 'none'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '11px',
                      fontWeight: '800',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: 'var(--color-muted)',
                      marginBottom: '6px'
                    }}>
                      Room Code
                    </label>
                    <input
                      type="text"
                      maxLength={8}
                      value={joinCodeInput}
                      onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
                      placeholder="5-LETTERS"
                      style={{
                        width: '100%',
                        minHeight: '46px',
                        padding: '10px 12px',
                        borderRadius: '10px',
                        border: '1.5px solid var(--color-border)',
                        background: 'var(--color-surface-subtle)',
                        fontSize: '14px',
                        fontWeight: '800',
                        fontFamily: 'var(--font-mono)',
                        letterSpacing: '0.08em',
                        color: 'var(--color-ink)',
                        outline: 'none'
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Connection Type & Session Length Selection (Only for Create Room) */}
            {mode === 'CREATE' && (
              <>
                <label style={{
                  display: 'block',
                  fontSize: '11px',
                  fontWeight: '800',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: 'var(--color-muted)',
                  marginBottom: '8px'
                }}>
                  Connection Type
                </label>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '8px',
                  marginBottom: '16px'
                }}>
                  {Object.values(RELATIONSHIP_TYPES).map((rel) => {
                    const isSelected = selectedRel === rel.id;
                    const Icon = REL_ICONS[rel.id] || Heart;
                    return (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => { playClickSound(); setSelectedRel(rel.id); }}
                        style={{
                          padding: '10px 6px',
                          minHeight: '76px',
                          borderRadius: '12px',
                          border: isSelected ? '2px solid var(--color-border-strong)' : '1.5px solid var(--color-border)',
                          background: isSelected ? 'var(--color-surface)' : 'var(--color-surface-subtle)',
                          boxShadow: isSelected ? '2px 3px 0 var(--color-border-strong)' : 'none',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '5px',
                          position: 'relative',
                          transform: isSelected ? 'translateY(-1px)' : 'none',
                          transition: 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1), background-color 160ms ease, border-color 160ms ease, box-shadow 160ms ease'
                        }}
                      >
                        {isSelected && (
                          <div style={{
                            position: 'absolute',
                            top: '5px',
                            left: '5px',
                            width: '16px',
                            height: '16px',
                            borderRadius: '50%',
                            background: 'var(--color-ink)',
                            color: 'var(--color-canvas)',
                            fontSize: '9.5px',
                            fontWeight: '900',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }} aria-label="Selected">
                            ✓
                          </div>
                        )}
                        <div style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          background: `${rel.color}22`,
                          color: rel.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <Icon size={14} strokeWidth={2.4} />
                        </div>
                        <span style={{
                          fontSize: '12px',
                          fontWeight: isSelected ? '800' : '600',
                          color: 'var(--color-ink)'
                        }}>
                          {rel.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Card Deck Size */}
                <label style={{
                  display: 'block',
                  fontSize: '11px',
                  fontWeight: '800',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: 'var(--color-muted)',
                  marginBottom: '8px'
                }}>
                  Card Deck Size
                </label>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '6px',
                  marginBottom: '14px'
                }}>
                  {Object.values(SESSION_LENGTHS).map((len) => {
                    const isSelected = selectedLength === len.id;
                    return (
                      <button
                        key={len.id}
                        type="button"
                        onClick={() => { playClickSound(); setSelectedLength(len.id); }}
                        style={{
                          padding: '8px 4px',
                          minHeight: '54px',
                          borderRadius: '10px',
                          border: isSelected ? '2px solid var(--color-border-strong)' : '1.5px solid var(--color-border)',
                          background: isSelected ? 'var(--color-surface)' : 'var(--color-surface-subtle)',
                          boxShadow: isSelected ? '2px 3px 0 var(--color-border-strong)' : 'none',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '2px',
                          textAlign: 'center',
                          transition: 'transform 150ms cubic-bezier(0.22, 1, 0.36, 1), background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease'
                        }}
                      >
                        <div className="tabular-nums" style={{ fontSize: '13px', fontWeight: '800', color: 'var(--color-ink)' }}>
                          {len.count}
                        </div>
                        <div style={{ fontSize: '10px', color: 'var(--color-muted)', fontWeight: '600' }}>
                          Cards
                        </div>
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {/* Primary Action Button */}
            {mode === 'CREATE' ? (
              <button
                onClick={handleCreateRoomSubmit}
                className="btn-primary"
                style={{ width: '100%', padding: '14px', minHeight: '48px', fontSize: '14.5px', fontWeight: '800' }}
              >
                <span>Deal Tabletop Deck</span>
                <ArrowRight size={17} strokeWidth={2.4} />
              </button>
            ) : (
              <button
                onClick={handleJoinRoomSubmit}
                disabled={!joinCodeInput.trim()}
                className="btn-primary"
                style={{
                  width: '100%',
                  padding: '14px',
                  minHeight: '48px',
                  fontSize: '14.5px',
                  fontWeight: '800',
                  opacity: joinCodeInput.trim() ? 1 : 0.45
                }}
              >
                <span>Connect & Join Deck</span>
                <ArrowRight size={17} strokeWidth={2.4} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Footer Legal & Privacy */}
      <div style={{ textAlign: 'center', marginTop: '2px' }}>
        <button
          type="button"
          onClick={() => { playClickSound(); onOpenLegal?.(); }}
          style={{
            background: 'none',
            border: 'none',
            minHeight: '44px',
            padding: '0 16px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            fontWeight: '600',
            color: 'var(--color-muted)',
            cursor: 'pointer',
            textDecoration: 'underline'
          }}
        >
          Privacy Policy & Terms
        </button>
      </div>
    </div>
  );
}
