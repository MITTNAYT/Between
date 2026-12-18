import React, { useState, useEffect } from 'react';
import { Bookmark, Sparkles, Shuffle, RotateCw, Check, Flame, Lightbulb, X, Edit3 } from 'lucide-react';
import InteractiveCard3D from './InteractiveCard3D';
import { getCardMascot, getCardThemeColor, getCardStickerLabel } from './CardMascots';
import { WILDCARD_INSPIRATIONS, getDigDeeperData } from '../utils/engine';
import { playClickSound, playChimeSound, playCardFlipSound, playCardShuffleSound } from '../utils/audio';
import { triggerHaptic } from '../utils/haptics';

export default function QuestionCard({
  question,
  turnIndicator,
  relationshipType = 'COUPLE',
  onPassTurn,
  isBookmarked = false,
  onToggleBookmark,
  swipeClass = '',
  onSwipeLeft,
  onSwipeRight,
  myName = 'You',
  peerName = 'Partner',
  hostName = 'Partner 1',
  guestName = 'Partner 2',
  isHost = true,
  isConnected = false,
  voteState = {},
  onCastVote = null,
  onShuffleVote = null,
  wildcardPrompt = null,
  onSelectWildcardPrompt = null,
  onSkipQuestion = null,
  isPartnerSpeaking = false
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedWildcardPrompt, setSelectedWildcardPrompt] = useState(wildcardPrompt || null);
  const [customWildcardInput, setCustomWildcardInput] = useState('');
  const [showCustomModal, setShowCustomModal] = useState(false);

  // Dig Deeper & Answering Hints State
  const digDeeperData = getDigDeeperData(question);
  const [hintOffset, setHintOffset] = useState(0);
  const hintList = digDeeperData.hints || [digDeeperData.hint];
  const currentHint = hintList[hintOffset % hintList.length] || hintList[0];

  // Always reset to front face and initial clue when switching cards
  useEffect(() => {
    setIsFlipped(false);
    setHintOffset(0);
  }, [question?.id]);

  const isWildcard = question?.isWildcard || question?.id?.startsWith('wildcard');
  const isVoteCard = question?.isVoteCard || question?.category === 'VOTE' || question?.id?.startsWith('vote-');
  const isMystery = question?.isMystery || question?.category === 'MYSTERY';
  const allPrompts = WILDCARD_INSPIRATIONS[relationshipType] || WILDCARD_INSPIRATIONS.COUPLE;

  // Blind simultaneous vote computed state
  const myRole = isHost ? 'host' : 'guest';
  const peerRole = isHost ? 'guest' : 'host';
  const myVote = voteState?.[myRole] || null;
  const peerVote = voteState?.[peerRole] || null;
  const [soloSimulatedPeerVote, setSoloSimulatedPeerVote] = useState(null);

  useEffect(() => {
    setSoloSimulatedPeerVote(null);
  }, [question?.id]);

  const effectivePeerVote = peerVote || (!isConnected ? soloSimulatedPeerVote : null);
  const showVoteReveal = Boolean(myVote && effectivePeerVote);
  const effectiveIsMatch = showVoteReveal && myVote === effectivePeerVote;

  const [wildcardOffset, setWildcardOffset] = useState(() => Math.floor(Math.random() * (allPrompts.length || 6)));

  // Keep in sync if peer selected a wildcard prompt
  useEffect(() => {
    if (wildcardPrompt) {
      setSelectedWildcardPrompt(wildcardPrompt);
    }
  }, [wildcardPrompt]);

  // Initialize wildcard prompt if empty
  useEffect(() => {
    if (isWildcard && !selectedWildcardPrompt && !wildcardPrompt && allPrompts.length > 0) {
      const initialPrompt = allPrompts[wildcardOffset % allPrompts.length];
      setSelectedWildcardPrompt(initialPrompt);
    }
  }, [isWildcard, selectedWildcardPrompt, wildcardPrompt, wildcardOffset, allPrompts]);

  const handleShuffleWildcard = (e) => {
    if (e) e.stopPropagation();
    playCardShuffleSound();
    triggerHaptic('medium');
    const nextOffset = (wildcardOffset + 1) % allPrompts.length;
    setWildcardOffset(nextOffset);
    const nextPrompt = allPrompts[nextOffset];
    setSelectedWildcardPrompt(nextPrompt);
    onSelectWildcardPrompt?.(nextPrompt);
  };

  const handleApplyCustomWildcard = (e) => {
    if (e) e.preventDefault();
    if (!customWildcardInput.trim()) return;
    playChimeSound();
    triggerHaptic('success');
    const custom = customWildcardInput.trim();
    setSelectedWildcardPrompt(custom);
    onSelectWildcardPrompt?.(custom);
    setShowCustomModal(false);
  };

  const toggleFlip = (e) => {
    if (e) e.stopPropagation();
    playCardFlipSound();
    triggerHaptic('light');
    setIsFlipped(prev => !prev);
  };

  const activeQuestionText = isWildcard
    ? (wildcardPrompt || selectedWildcardPrompt || allPrompts[wildcardOffset % allPrompts.length] || question.text)
    : question.text;

  const themeColor = getCardThemeColor(question);
  const Mascot = getCardMascot(question?.category, question?.id, question?.depth);

  // FRONT CONTENT (Authentic Tabletop Playing Card Face)
  const frontContent = (
    <div
      className="card-face-canvas"
      style={{
        background: themeColor,
        borderRadius: '12px',
        padding: 'clamp(14px, 3.5vw, 18px) clamp(12px, 3vw, 16px)',
        minHeight: 'clamp(370px, 52vh, 450px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        textAlign: 'center',
        position: 'relative',
        boxSizing: 'border-box',
        border: '1.5px solid #1C1917',
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.45)'
      }}
    >
      {/* Top Header Row: Pure Tabletop Aesthetic matching reference photo */}
      <div style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px',
        marginBottom: '4px'
      }}>
        {/* Left: Non-interactive Deck Monogram Stamp (prevents ambiguity with Bookmark) */}
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10.5px',
            fontWeight: '800',
            letterSpacing: '0.12em',
            color: '#1C1917',
            opacity: 0.72,
            textTransform: 'uppercase',
            paddingLeft: '4px',
            userSelect: 'none'
          }}
          aria-hidden="true"
        >
          BETWEEN
        </div>

        {/* Right: 44x44 Accessible Tactile Bookmark Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            playClickSound();
            onToggleBookmark?.();
          }}
          style={{
            background: '#FFFFFF',
            border: '1.8px solid #1C1917',
            borderRadius: '50%',
            cursor: 'pointer',
            width: '44px',
            height: '44px',
            minWidth: '44px',
            minHeight: '44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isBookmarked ? '#CF4328' : '#1C1917',
            boxShadow: '2px 2px 0 #1C1917',
            transition: 'transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          title={isBookmarked ? 'Moment saved to your hand' : 'Save this moment'}
          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark this card'}
        >
          <Bookmark
            size={17}
            strokeWidth={2.4}
            fill={isBookmarked ? 'currentColor' : 'none'}
            color={isBookmarked ? '#CF4328' : '#1C1917'}
          />
        </button>
      </div>

      {/* Center Hero Area: Comic Spot Illustration */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: isVoteCard ? '2px 0' : '4px 0',
        userSelect: 'none'
      }}>
        <Mascot size={isVoteCard ? 92 : 134} />
      </div>

      {/* White Sticker/Label Badge directly matching photo (e.g. DOWNCYCLING, NÄHCAFE, SPECKGÜRTEL) */}
      <div style={{ margin: '4px 0 6px', userSelect: 'none' }}>
        <div className="card-label-sticker">
          <span>{getCardStickerLabel(question)}</span>
        </div>
      </div>

      {/* Main Question Text: High-contrast, clean modern font matching German card prompts */}
      <div style={{
        flex: '1',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        padding: '4px 8px 6px'
      }}>
        <h2 className="card-prompt-text" style={{
          maxWidth: '430px',
          margin: 0,
          textAlign: 'center'
        }}>
          {isWildcard
            ? (activeQuestionText ? `“${activeQuestionText}”` : question.text)
            : question.text
          }
        </h2>
      </div>

      {/* Rapid-Fire "Who's More Likely To?" Blind Vote Interactive Controls */}
      {isVoteCard && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            width: '100%',
            maxWidth: '380px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            margin: '4px 0 6px',
            userSelect: 'none'
          }}
        >
          {/* Two Player Vote Buttons */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '8px',
            width: '100%'
          }}>
            {[
              { role: 'host', name: hostName || 'Partner 1' },
              { role: 'guest', name: guestName || 'Partner 2' }
            ].map((option) => {
              const isMyChoice = myVote === option.role;
              const isPeerChoice = showVoteReveal && effectivePeerVote === option.role;
              return (
                <button
                  key={option.role}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onCastVote?.(question.id, option.role);
                  }}
                  style={{
                    minHeight: '44px',
                    padding: '8px 10px',
                    borderRadius: '12px',
                    border: '1.8px solid #1C1917',
                    background: isMyChoice ? '#1C1917' : '#FFFFFF',
                    color: isMyChoice ? '#FFFFFF' : '#1C1917',
                    fontSize: '13.5px',
                    fontWeight: '800',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '2px',
                    boxShadow: isMyChoice ? '0 3px 0 #000000' : '2px 2px 0 #1C1917',
                    transitionProperty: 'transform, background-color, box-shadow',
                    transitionDuration: '150ms'
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    {isMyChoice && <Check size={13} strokeWidth={3} />}
                    <span>{option.name}</span>
                  </span>
                  {showVoteReveal && (isMyChoice || isPeerChoice) && (
                    <span style={{
                      fontSize: '10px',
                      fontWeight: '700',
                      opacity: isMyChoice ? 0.85 : 0.72
                    }}>
                      {isMyChoice && isPeerChoice
                        ? 'Both picked!'
                        : (isMyChoice ? 'Your pick' : `${peerName}'s pick`)
                      }
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Blind Status or Reveal Result Banner */}
          {showVoteReveal ? (
            <div style={{
              width: '100%',
              padding: '8px 12px',
              borderRadius: '10px',
              background: effectiveIsMatch ? '#1C1917' : '#D94E34',
              color: '#FFFFFF',
              fontSize: '12px',
              fontWeight: '800',
              textAlign: 'center',
              boxShadow: '0 4px 12px rgba(28, 25, 23, 0.16)'
            }}>
              {effectiveIsMatch
                ? `🥂 MATCHED! You both agree on ${myVote === 'host' ? hostName : guestName}!`
                : `🔥 SPLIT VOTE! Debate why you picked differently!`
              }
            </div>
          ) : (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              flexWrap: 'wrap',
              fontSize: '11.5px',
              fontWeight: '700',
              color: '#1C1917',
              opacity: 0.82
            }}>
              <span>
                {myVote && !peerVote
                  ? `Locked! Waiting for ${peerName} to vote...`
                  : (!myVote && peerVote
                    ? `${peerName} locked their vote! Tap yours to reveal`
                    : 'Secret vote — reveals once both pick')
                }
              </span>
              {!isConnected && myVote && !soloSimulatedPeerVote && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    playChimeSound();
                    setSoloSimulatedPeerVote(Math.random() < 0.5 ? 'host' : 'guest');
                  }}
                  className="card-ink-btn"
                  style={{
                    minHeight: '30px',
                    padding: '3px 11px',
                    fontSize: '11px'
                  }}
                >
                  Solo Reveal
                </button>
              )}
            </div>
          )}

          {/* Shuffle Another Vote Prompt */}
          {onShuffleVote && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onShuffleVote();
              }}
              className="card-ink-btn"
              style={{
                minHeight: '34px',
                padding: '5px 14px',
                fontSize: '12px'
              }}
            >
              <Shuffle size={12} strokeWidth={2.4} />
              <span>Shuffle Vote Prompt</span>
            </button>
          )}
        </div>
      )}

      {/* Wildcard Tactile Action Pills (Symmetric 50/50 Grid) */}
      {isWildcard && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '8px',
          width: '100%',
          maxWidth: '300px',
          margin: '6px auto 4px',
          userSelect: 'none'
        }}>
          <button
            type="button"
            onClick={handleShuffleWildcard}
            className="card-ink-btn"
            style={{
              width: '100%',
              minHeight: '38px',
              padding: '6px 10px',
              fontSize: '12px'
            }}
            title="Shuffle to another wildcard question"
          >
            <Shuffle size={12} strokeWidth={2.4} />
            <span>Inspire Me</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              playClickSound();
              setShowCustomModal(true);
            }}
            className="card-ink-btn"
            style={{
              width: '100%',
              minHeight: '38px',
              padding: '6px 10px',
              fontSize: '12px'
            }}
            title="Type your own custom wildcard question"
          >
            <Edit3 size={12} strokeWidth={2.4} color="#C6882C" />
            <span>Write Custom</span>
          </button>
        </div>
      )}

      {/* Primary Action: Clear 44px Tactile Flip Button */}
      <button
        type="button"
        onClick={toggleFlip}
        className="card-ink-btn"
        style={{
          minHeight: '44px',
          padding: '8px 22px',
          fontSize: '13.5px',
          marginTop: '6px'
        }}
        title="Flip card for follow-up question & answering hints"
      >
        <RotateCw size={14} strokeWidth={2.4} color="#8A580B" />
        <span>Follow-up & Hints</span>
      </button>
    </div>
  );

  // BACK CONTENT (3D Flipped Side: The Unspoken Layer & Micro-Challenge)
  const backContent = (
    <div
      className="card-face-canvas card-face-canvas-back"
      style={{
        background: themeColor,
        borderRadius: '12px',
        padding: 'clamp(14px, 3.5vw, 18px) clamp(12px, 3vw, 16px)',
        minHeight: 'clamp(370px, 52vh, 450px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'stretch',
        textAlign: 'left',
        position: 'relative',
        boxSizing: 'border-box',
        border: '1.5px solid #1C1917',
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.45)',
        gap: '10px'
      }}
    >
      {/* Back Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px',
        marginBottom: '2px'
      }}>
        <div className="card-label-sticker" style={{ fontSize: '11px', padding: '4px 12px', gap: '5px' }}>
          <Sparkles size={11} color="#8A580B" />
          <span>THE UNSPOKEN LAYER</span>
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: '800', color: '#1C1917', opacity: 0.72, letterSpacing: '0.1em' }}>
          REVERSE
        </span>
      </div>

      {/* Main Back Content: Tailored Follow-up & Answering Clues */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px', animation: 'fadeIn 0.25s ease-out' }}>
        {/* Section 1: The Tailored Follow-up Questions */}
        <div style={{
          padding: '12px 14px',
          borderRadius: '12px',
          background: '#FFFFFF',
          border: '1px solid rgba(28, 25, 23, 0.1)',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '6px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '10.5px',
              fontWeight: '800',
              color: '#1C1917',
              letterSpacing: '0.08em',
              textTransform: 'uppercase'
            }}>
              <Flame size={12} strokeWidth={2.4} color="#C03D24" />
              <span>Follow-Up Prompts</span>
            </div>
            {digDeeperData.followUps && digDeeperData.followUps.length > 1 && (
              <span style={{ fontSize: '10.5px', color: '#625A52', fontWeight: '700' }}>
                {digDeeperData.followUps.length} Prompts
              </span>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {(digDeeperData.followUps || [digDeeperData.followUp]).map((fu, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                {digDeeperData.followUps && digDeeperData.followUps.length > 1 && (
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    background: '#1C1917',
                    color: '#FFFFFF',
                    fontSize: '10px',
                    fontWeight: '800',
                    flexShrink: 0,
                    marginTop: '2px'
                  }}>
                    {idx + 1}
                  </span>
                )}
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(13px, 3.4vw, 15px)',
                  fontWeight: '600',
                  lineHeight: '1.4',
                  color: '#1C1917',
                  margin: 0
                }}>
                  “{fu}”
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Helpful Answering Hints & Clues */}
        <div style={{
          padding: '12px 14px',
          borderRadius: '12px',
          background: '#FFFFFF',
          border: '1px solid rgba(28, 25, 23, 0.1)',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
          display: 'flex',
          flexDirection: 'column',
          gap: '7px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '10px',
              fontWeight: '800',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#1C1917'
            }}>
              <Lightbulb size={12} strokeWidth={2.4} color="#C6882C" />
              <span>HINTS & CLUES TO ANSWER</span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                playCardShuffleSound();
                triggerHaptic('light');
                setHintOffset(prev => prev + 1);
              }}
              className="card-ink-btn"
              style={{
                minHeight: '44px',
                padding: '6px 14px',
                fontSize: '12px',
                background: '#FAF5EB',
                boxShadow: '1.5px 1.5px 0 #1C1917'
              }}
              title="Show another answering clue"
            >
              <Shuffle size={12} strokeWidth={2.4} />
              <span>Next Clue</span>
            </button>
          </div>

          <div style={{ fontSize: '13.5px', fontWeight: '800', color: '#1C1917' }}>
            {currentHint.title}
          </div>

          <p style={{ fontSize: '12.5px', color: '#4A443E', lineHeight: '1.45', margin: 0 }}>
            {currentHint.clue}
          </p>

          {currentHint.starter && (
            <div style={{
              marginTop: '2px',
              padding: '8px 10px',
              borderRadius: '8px',
              background: '#FAF5EB',
              border: '1px dashed rgba(28, 25, 23, 0.28)',
              fontSize: '12px',
              color: '#1C1917',
              lineHeight: '1.35'
            }}>
              <span style={{ fontWeight: '800', fontSize: '10.5px', letterSpacing: '0.05em', textTransform: 'uppercase', color: '#625A52', display: 'block', marginBottom: '2px' }}>
                Try Starting With
              </span>
              <span style={{ fontWeight: '700', fontStyle: 'italic' }}>
                {currentHint.starter}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom-Centered Mirror Flip Action (Zero Thumb Travel vs Front Button) */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2px' }}>
        <button
          type="button"
          onClick={toggleFlip}
          className="card-ink-btn"
          style={{
            minHeight: '44px',
            padding: '8px 22px',
            fontSize: '13.5px'
          }}
          title="Flip back to question front"
        >
          <RotateCw size={14} strokeWidth={2.4} color="#8A580B" />
          <span>Back to Question</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <InteractiveCard3D 
        isWildcard={isWildcard} 
        swipeClass={swipeClass}
        onSwipeLeft={onSwipeLeft}
        onSwipeRight={onSwipeRight}
        isFlipped={isFlipped}
        frontContent={frontContent}
        backContent={backContent}
        className="question-card-inner"
      />

      {/* Clean Tactile Modal for Custom Wildcard Question Input */}
      {showCustomModal && (
        <div
          className="modal-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(28, 25, 23, 0.65)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            zIndex: 9999,
            animation: 'fadeIn 0.2s ease-out'
          }}
          onClick={() => setShowCustomModal(false)}
        >
          <div
            className="tabletop-playing-card"
            style={{
              maxWidth: '420px',
              width: '100%',
              padding: '20px',
              background: '#FFFFFF',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.25)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '14px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div className="tabletop-star-badge" style={{ width: '24px', height: '24px', fontSize: '11px' }}>
                  ★
                </div>
                <div className="card-label-sticker" style={{ fontSize: '11px', padding: '3px 10px' }}>
                  WILDCARD CREATOR
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowCustomModal(false)}
                className="btn-icon"
                style={{ width: '32px', height: '32px', minWidth: '32px', minHeight: '32px' }}
                title="Close"
              >
                <X size={15} />
              </button>
            </div>

            <h3 style={{
              fontSize: '17px',
              fontWeight: '800',
              color: '#1C1917',
              margin: '0 0 4px',
              fontFamily: 'var(--font-display)'
            }}>
              Write Your Wildcard Question
            </h3>
            <p style={{
              fontSize: '13px',
              color: '#443E38',
              lineHeight: '1.45',
              margin: '0 0 14px'
            }}>
              Ask your partner anything you have been wondering about. When submitted, the card on both screens will update in real time.
            </p>

            <form onSubmit={handleApplyCustomWildcard}>
              <textarea
                value={customWildcardInput}
                onChange={(e) => setCustomWildcardInput(e.target.value)}
                placeholder="What is something you've always wanted to ask me?"
                rows={3}
                autoFocus
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '12px',
                  border: '1.8px solid #1C1917',
                  fontSize: '14.5px',
                  lineHeight: '1.45',
                  color: '#1C1917',
                  background: '#FAF6F0',
                  boxSizing: 'border-box',
                  resize: 'none',
                  outline: 'none',
                  fontFamily: 'var(--font-body)',
                  marginBottom: '12px'
                }}
              />

              {/* Quick Inspiration Starters */}
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '10.5px', fontWeight: '800', letterSpacing: '0.06em', color: '#6E6358', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Quick Inspirations:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {[
                    "What's a memory of us that always makes you smile?",
                    "What is something you've been putting off telling me?",
                    "What is a dream you're still working toward?",
                    "When did you last feel completely understood by me?"
                  ].map((sug, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCustomWildcardInput(sug)}
                      style={{
                        padding: '6px 10px',
                        borderRadius: '8px',
                        border: '1.5px solid rgba(28, 25, 23, 0.28)',
                        background: '#FAF5EB',
                        fontSize: '11.5px',
                        fontWeight: '600',
                        color: '#1C1917',
                        cursor: 'pointer',
                        textAlign: 'left',
                        lineHeight: '1.3'
                      }}
                    >
                      “{sug.slice(0, 34)}...”
                    </button>
                  ))}
                </div>
              </div>

              {/* Equal 50/50 Modal Action Buttons */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowCustomModal(false)}
                  className="card-ink-btn"
                  style={{ width: '100%', minHeight: '44px', fontSize: '13.5px' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!customWildcardInput.trim()}
                  className="btn-primary"
                  style={{
                    width: '100%',
                    minHeight: '44px',
                    fontSize: '13.5px',
                    opacity: !customWildcardInput.trim() ? 0.45 : 1
                  }}
                >
                  Set Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
