import React, { useState, useEffect, useRef } from 'react';
import { Smile, X } from 'lucide-react';
import { playReactionSound } from '../utils/audio';
import { triggerHaptic } from '../utils/haptics';

export const PRIMARY_REACTIONS = [
  {
    id: 'heart',
    symbol: '❤️',
    label: 'Heart',
    hint: 'Warmth, love & affection',
    color: '#E11D48',
    glow: 'rgba(225, 29, 72, 0.28)',
    haptic: 'heartbeat'
  },
  {
    id: 'teary_smile',
    symbol: '🥹',
    label: 'Holding Tears',
    hint: 'Deeply moved & touched',
    color: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.28)',
    haptic: 'pop'
  },
  {
    id: 'hug',
    symbol: '🫂',
    label: 'Hug',
    hint: 'Warm embrace & safe space',
    color: '#2DD4BF',
    glow: 'rgba(45, 212, 191, 0.28)',
    haptic: 'medium'
  },
  {
    id: 'cheers',
    symbol: '🥂',
    label: 'Cheers',
    hint: 'Celebrating this moment together',
    color: '#D97706',
    glow: 'rgba(217, 119, 6, 0.28)',
    haptic: 'pop'
  },
  {
    id: 'sparkles',
    symbol: '✨',
    label: 'Sparkles',
    hint: 'Magic & bright energy',
    color: '#CA8A04',
    glow: 'rgba(202, 138, 4, 0.28)',
    haptic: 'light'
  },
  {
    id: 'fire',
    symbol: '🔥',
    label: 'Fire',
    hint: 'Bold, passionate & heated',
    color: '#EF4444',
    glow: 'rgba(239, 68, 68, 0.28)',
    haptic: 'pop'
  },
  {
    id: 'pleading',
    symbol: '🥺',
    label: 'Puppy Eyes',
    hint: 'Soft, sweet & tender',
    color: '#EC4899',
    glow: 'rgba(236, 72, 153, 0.28)',
    haptic: 'light'
  }
];

export const EXTRA_REACTIONS = [
  { id: 'kiss', symbol: '💋', label: 'Kiss', hint: 'Sending a kiss', haptic: 'pop' },
  { id: 'heart_hands', symbol: '🫶', label: 'Heart Hands', hint: 'Heart hands of appreciation', haptic: 'medium' },
  { id: 'smiling_hearts', symbol: '🥰', label: 'Smiling Hearts', hint: 'Warmly smiling with love', haptic: 'pop' },
  { id: 'peeking', symbol: '🫣', label: 'Peeking', hint: 'Shy peek & butterflies', haptic: 'light' },
  { id: 'love_letter', symbol: '💌', label: 'Love Letter', hint: 'Saving this memory forever', haptic: 'pop' },
  { id: 'moon', symbol: '🌙', label: 'Moon', hint: 'Late-night cozy talks', haptic: 'light' },
  { id: 'thought_bubble', symbol: '💭', label: 'Thought Bubble', hint: 'Quietly reflecting on that', haptic: 'light' },
  { id: 'dove', symbol: '🕊️', label: 'Dove', hint: 'Peace, calm & gentleness', haptic: 'light' }
];

export default function ReactionBar({ onSendReaction, hideLabel = false }) {
  const [combos, setCombos] = useState({});
  const [hoveredItem, setHoveredItem] = useState(null);
  const [showExtraTray, setShowExtraTray] = useState(false);
  const comboTimersRef = useRef({});
  const dockRef = useRef(null);

  // Close extra tray on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dockRef.current && !dockRef.current.contains(e.target)) {
        setShowExtraTray(false);
      }
    };
    if (showExtraTray) {
      document.addEventListener('pointerdown', handleOutsideClick);
    }
    return () => document.removeEventListener('pointerdown', handleOutsideClick);
  }, [showExtraTray]);

  const handleTap = (item) => {
    const itemId = item.id;
    const currentCount = (combos[itemId] || 0) + 1;

    setCombos(prev => ({ ...prev, [itemId]: currentCount }));

    // Reset combo timer
    if (comboTimersRef.current[itemId]) {
      clearTimeout(comboTimersRef.current[itemId]);
    }
    comboTimersRef.current[itemId] = setTimeout(() => {
      setCombos(prev => {
        const next = { ...prev };
        delete next[itemId];
        return next;
      });
    }, 1200);

    // Audio & Haptic feedback
    playReactionSound(item.symbol, currentCount - 1);
    triggerHaptic(item.haptic || 'pop');

    // Notify parent
    onSendReaction?.(item.symbol, {
      id: item.id,
      label: item.label,
      combo: currentCount
    });
  };

  return (
    <div ref={dockRef} className="reaction-dock" role="toolbar" aria-label="Reaction Bar">
      {!hideLabel && (
        <span className="reaction-dock-label">
          React
        </span>
      )}

      {/* Primary Curated Emojis */}
      {PRIMARY_REACTIONS.map((item) => {
        const comboCount = combos[item.id] || 0;
        const isHovered = hoveredItem?.id === item.id;

        return (
          <div key={item.id} style={{ position: 'relative' }}>
            {/* Combo Count Badge */}
            {comboCount > 1 && (
              <span className="reaction-combo-badge">
                x{comboCount}
              </span>
            )}

            {/* Hover Tooltip */}
            {isHovered && (
              <div className="reaction-tooltip">
                <span>{item.label}</span>
              </div>
            )}

            {/* Tactile Emoji Button */}
            <button
              type="button"
              className="reaction-btn"
              onClick={() => handleTap(item)}
              onMouseEnter={() => setHoveredItem(item)}
              onMouseLeave={() => setHoveredItem(null)}
              aria-label={`${item.label} reaction: ${item.hint}`}
              title={item.hint}
              style={{
                textShadow: isHovered ? `0 0 16px ${item.glow}` : 'none'
              }}
            >
              <span style={{ display: 'inline-block', filter: isHovered ? 'drop-shadow(0 2px 8px rgba(0,0,0,0.2))' : 'none' }}>
                {item.symbol}
              </span>
            </button>
          </div>
        );
      })}

      {/* More / Extra Tray Toggle Button */}
      <div style={{ position: 'relative' }}>
        <button
          type="button"
          onClick={() => setShowExtraTray(prev => !prev)}
          className="reaction-btn"
          style={{
            width: 'clamp(34px, 8vw, 38px)',
            height: 'clamp(34px, 8vw, 38px)',
            fontSize: '15px',
            color: showExtraTray ? 'var(--color-ember)' : 'var(--color-body)',
            background: showExtraTray ? 'rgba(217, 78, 52, 0.12)' : 'transparent'
          }}
          aria-label={showExtraTray ? 'Close extra reactions' : 'Open more intimate reactions'}
          title={showExtraTray ? 'Close reactions tray' : 'More reactions'}
        >
          {showExtraTray ? <X size={17} strokeWidth={2.5} /> : <Smile size={18} strokeWidth={2.2} />}
        </button>

        {/* Floating Extended Reaction Tray Popover */}
        {showExtraTray && (
          <div className="reaction-tray-popover" role="dialog" aria-label="Extra reactions">
            {EXTRA_REACTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="reaction-tray-btn"
                onClick={() => {
                  handleTap(item);
                }}
                title={item.hint}
                aria-label={`${item.label}: ${item.hint}`}
              >
                {item.symbol}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
