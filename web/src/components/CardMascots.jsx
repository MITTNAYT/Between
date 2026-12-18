import React, { useId } from 'react';

/**
 * ============================================================================
 * HAND-INKED RISOGRAPH VECTOR ILLUSTRATIONS
 * Instant-loading (0ms network cost), crisp at all DPIs, bold #1C1917 penwork,
 * flat screenprint fills, halftone shadows, and playful editorial character.
 * ============================================================================
 */

function HalftonePattern({ id, opacity = 0.16, spacing = 5 }) {
  return (
    <pattern id={id} width={spacing} height={spacing} patternUnits="userSpaceOnUse">
      <circle cx={spacing * 0.4} cy={spacing * 0.4} r="1" fill="#1C1917" fillOpacity={opacity} />
    </pattern>
  );
}

function SvgArtFrame({ size = 116, motionClass = '', className = '', label, children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`mascot-animated ${motionClass} ${className}`.trim()}
      style={{
        filter: 'drop-shadow(0 5px 10px rgba(28, 25, 23, 0.12))',
        userSelect: 'none',
        pointerEvents: 'none',
        flexShrink: 0
      }}
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  );
}

// 1. Cozy Coffee Cups (Morning Talks, Safe Warmth)
export function CozyCoffeeCupsIllustration({ size = 116, className = '' }) {
  const patId = `coffeeDot_${useId().replace(/:/g, '')}`;
  return (
    <SvgArtFrame size={size} motionClass="mascot-cup" className={className} label="Two cozy coffee cups with rising heart steam">
      <defs>
        <HalftonePattern id={patId} opacity={0.18} />
      </defs>

      {/* Subtle coaster shadow */}
      <ellipse cx="60" cy="98" rx="42" ry="7" fill={`url(#${patId})`} />

      {/* Left Mug (Terracotta) */}
      <path d="M25 60C16 60 15 79 25 79" stroke="#1C1917" strokeWidth="3.2" strokeLinecap="round" />
      <path
        d="M25 50H54V80C54 89 47 95 39.5 95C32 95 25 89 25 80V50Z"
        fill="#D94E34"
        stroke="#1C1917"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <ellipse cx="39.5" cy="50" rx="14.5" ry="4.8" fill="#FFF7EB" stroke="#1C1917" strokeWidth="2.8" />
      <ellipse cx="39.5" cy="50.5" rx="9" ry="2.2" fill="#4A3426" />
      {/* Cream glaze band */}
      <path d="M27 65C34 67 45 67 52 65V73C45 75 34 75 27 73V65Z" fill="#FFF7EB" stroke="#1C1917" strokeWidth="2.2" />

      {/* Right Mug (Cream & Ochre) */}
      <path d="M95 62C104 62 105 81 95 81" stroke="#1C1917" strokeWidth="3.2" strokeLinecap="round" />
      <path
        d="M66 53H95V82C95 90.5 88 96 80.5 96C73 96 66 90.5 66 82V53Z"
        fill="#FFF7EB"
        stroke="#1C1917"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <ellipse cx="80.5" cy="53" rx="14.5" ry="4.8" fill="#FFF7EB" stroke="#1C1917" strokeWidth="2.8" />
      <ellipse cx="80.5" cy="53.5" rx="9" ry="2.2" fill="#4A3426" />
      {/* Sage accent stripe */}
      <path d="M68 68C75 70 86 70 93 68V76C86 78 75 78 68 76V68Z" fill="#E8AE3E" stroke="#1C1917" strokeWidth="2.2" />

      {/* Rising Ink Steam & Tiny Coral Heart */}
      <path d="M39 40C35 34 43 29 41 22" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M81 43C85 37 77 32 79 25" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M60 33C60 33 52 27.5 52 22C52 19 54.5 17 57 17C58.8 17 60 18.2 60 19.6C60 18.2 61.2 17 63 17C65.5 17 68 19 68 22C68 27.5 60 33 60 33Z"
        fill="#D94E34"
        stroke="#1C1917"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="49" cy="18" r="1.8" fill="#1C1917" />
      <circle cx="71" cy="20" r="1.8" fill="#1C1917" />
    </SvgArtFrame>
  );
}

// 2. Matchstick Spark (Wildcard / First Spark / Chemistry)
export function MatchSparkIllustration({ size = 116, className = '' }) {
  const patId = `matchDot_${useId().replace(/:/g, '')}`;
  return (
    <SvgArtFrame size={size} motionClass="mascot-spark" className={className} label="Igniting matchstick with hand-inked flame burst">
      <defs>
        <HalftonePattern id={patId} opacity={0.18} />
      </defs>

      {/* Outer Warm Flame Halo */}
      <path
        d="M72 15C85 26 92 38 89 51C86 61 77 67 67 65C58 63 52 54 54 44C56 35 65 27 72 15Z"
        fill="#E8AE3E"
        stroke="#1C1917"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Inner Coral Flame Tongue */}
      <path
        d="M72 30C78 37 81 45 78 52C76 57 71 60 66 58C61 56 60 50 62 44C64 39 69 35 72 30Z"
        fill="#D94E34"
        stroke="#1C1917"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Cream Spark Tear */}
      <ellipse cx="70" cy="48" rx="3.5" ry="5.5" transform="rotate(14 70 48)" fill="#FFF7EB" />

      {/* Wooden Matchstick Shaft angled diagonally */}
      <path
        d="M23 99L61 56L67 62L29 105C27 107 24 107 22 105C20 103 21 101 23 99Z"
        fill="#FFF7EB"
        stroke="#1C1917"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M29 99L58 66" stroke="#D7CEC1" strokeWidth="2.2" strokeLinecap="round" />

      {/* Burnt Charcoal Match Head */}
      <ellipse cx="66" cy="56" rx="7.5" ry="6" transform="rotate(-42 66 56)" fill="#1C1917" />
      <circle cx="65" cy="55" r="2.2" fill="#D94E34" />

      {/* Retro Ink Spark Ticks */}
      <line x1="44" y1="30" x2="50" y2="35" stroke="#1C1917" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="94" y1="26" x2="88" y2="32" stroke="#1C1917" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="99" y1="49" x2="93" y2="49" stroke="#1C1917" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M40 50L44 50L45.5 46L47 50L51 50L48 52.5L49 56.5L45.5 54L42 56.5L43 52.5Z" fill="#FFF7EB" stroke="#1C1917" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="88" cy="68" r="2.4" fill="#D94E34" stroke="#1C1917" strokeWidth="1.5" />
    </SvgArtFrame>
  );
}

// 3. Candle Flame (Midnight Whispers, Warmth)
export function CandleFlameIllustration({ size = 116, className = '' }) {
  const patId = `candleDot_${useId().replace(/:/g, '')}`;
  return (
    <SvgArtFrame size={size} motionClass="mascot-candle" className={className} label="Warm candle in saucer with ink halftone glow">
      <defs>
        <HalftonePattern id={patId} opacity={0.16} />
      </defs>

      {/* Halo Ring */}
      <circle cx="60" cy="30" r="22" fill={`url(#${patId})`} />

      {/* Flame */}
      <path
        d="M60 12C69 22 72 30 69 38C67 43 63.5 45 60 45C56.5 45 53 43 51 38C48 30 51 22 60 12Z"
        fill="#E8AE3E"
        stroke="#1C1917"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M60 25C64 30 65 36 63 40C62 42 58 42 57 40C55 36 56 30 60 25Z"
        fill="#D94E34"
        stroke="#1C1917"
        strokeWidth="2"
      />
      <line x1="60" y1="45" x2="60" y2="51" stroke="#1C1917" strokeWidth="2.8" strokeLinecap="round" />

      {/* Wax Candle Body with Organic Drip */}
      <path
        d="M44 52C44 49 76 49 76 52V89H44V52Z"
        fill="#FFF7EB"
        stroke="#1C1917"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M44 53C48 56 51 56 53 66C54 71 57 71 58 63C59 56 64 56 66 61C68 65 71 62 76 55V52C76 50 44 50 44 52V53Z"
        fill="#F4DFC2"
        stroke="#1C1917"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Brass Chamber Holder Saucer & Loop Handle */}
      <path d="M87 86C96 86 99 95 90 96H83" stroke="#1C1917" strokeWidth="3.2" strokeLinecap="round" />
      <path
        d="M27 89H91C88 97 79 101 59 101C39 101 30 97 27 89Z"
        fill="#E8AE3E"
        stroke="#1C1917"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Glow Rays */}
      <line x1="34" y1="24" x2="40" y2="27" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="86" y1="24" x2="80" y2="27" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="60" y1="5" x2="60" y2="8" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" />
    </SvgArtFrame>
  );
}

// 4. Folded Letter (Unspoken Thoughts, Confessions)
export function FoldedLetterIllustration({ size = 116, className = '' }) {
  const patId = `letterDot_${useId().replace(/:/g, '')}`;
  return (
    <SvgArtFrame size={size} motionClass="mascot-glide" className={className} label="Sealed love letter envelope with heart wax stamp">
      <defs>
        <HalftonePattern id={patId} opacity={0.16} />
      </defs>

      <g transform="rotate(-6 60 62)">
        {/* Offset shadow */}
        <rect x="20" y="37" width="84" height="56" rx="8" fill={`url(#${patId})`} />
        {/* Envelope Base */}
        <rect x="17" y="33" width="84" height="56" rx="8" fill="#FFF7EB" stroke="#1C1917" strokeWidth="3.2" />
        {/* Envelope Fold Flap */}
        <path
          d="M19 36L59 66L99 36"
          fill="#F4E8D4"
          stroke="#1C1917"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M19 86L44 61" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M99 86L74 61" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" />

        {/* Wax Seal */}
        <circle cx="59" cy="63" r="13.5" fill="#D94E34" stroke="#1C1917" strokeWidth="3" />
        {/* Cream Heart inside Seal */}
        <path
          d="M59 70C59 70 52 65.5 52 61C52 58.6 54 57 56.2 57C57.6 57 58.6 57.8 59 58.8C59.4 57.8 60.4 57 61.8 57C64 57 66 58.6 66 61C66 65.5 59 70 59 70Z"
          fill="#FFF7EB"
        />
      </g>

      {/* Little Ink Sparkles */}
      <path d="M94 21L96 26L101 28L96 30L94 35L92 30L87 28L92 26Z" fill="#E8AE3E" stroke="#1C1917" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="20" cy="28" r="2.2" fill="#1C1917" />
      <circle cx="101" cy="84" r="2" fill="#D94E34" stroke="#1C1917" strokeWidth="1.2" />
    </SvgArtFrame>
  );
}

// 5. Star Constellation (Destiny, Dreams, Future)
export function ConstellationIllustration({ size = 116, className = '' }) {
  const patId = `constDot_${useId().replace(/:/g, '')}`;
  return (
    <SvgArtFrame size={size} motionClass="mascot-glide" className={className} label="Star constellation map forming a heart arc">
      <defs>
        <HalftonePattern id={patId} opacity={0.14} />
      </defs>

      <circle cx="60" cy="60" r="42" fill={`url(#${patId})`} />

      {/* Dashed Sky Constellation Map Lines */}
      <path
        d="M25 50L44 29L60 44L79 27L96 49L60 91L25 50Z"
        stroke="#1C1917"
        strokeWidth="2.4"
        strokeDasharray="4 4"
        strokeLinejoin="round"
      />
      <line x1="44" y1="29" x2="60" y2="91" stroke="#1C1917" strokeWidth="1.8" strokeOpacity="0.35" />

      {/* Anchor Stars */}
      <path d="M44 20L46.8 26.8L54 29L46.8 31.2L44 38L41.2 31.2L34 29L41.2 26.8Z" fill="#E8AE3E" stroke="#1C1917" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M79 18L82 24.8L89 27L82 29.2L79 36L76 29.2L69 27L76 24.8Z" fill="#FFF7EB" stroke="#1C1917" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M60 80L63.4 87.6L71 91L63.4 94.4L60 102L56.6 94.4L49 91L56.6 87.6Z" fill="#D94E34" stroke="#1C1917" strokeWidth="2.8" strokeLinejoin="round" />

      {/* Side Nodes */}
      <circle cx="25" cy="50" r="5" fill="#FFF7EB" stroke="#1C1917" strokeWidth="2.6" />
      <circle cx="96" cy="49" r="5" fill="#E8AE3E" stroke="#1C1917" strokeWidth="2.6" />
      <circle cx="60" cy="44" r="4" fill="#FFF7EB" stroke="#1C1917" strokeWidth="2.4" />

      <circle cx="23" cy="27" r="2" fill="#1C1917" />
      <circle cx="95" cy="79" r="2.2" fill="#1C1917" />
      <circle cx="34" cy="82" r="1.8" fill="#D94E34" />
    </SvgArtFrame>
  );
}

// 6. Clinking Coupe Glasses (Chemistry, Date Night, Vote)
export function ClinkingGlassesIllustration({ size = 116, className = '' }) {
  const patId = `glassDot_${useId().replace(/:/g, '')}`;
  return (
    <SvgArtFrame size={size} motionClass="mascot-spark" className={className} label="Two clinking coupe glasses with comic toast sparkle">
      <defs>
        <HalftonePattern id={patId} opacity={0.16} />
      </defs>

      <ellipse cx="60" cy="100" rx="38" ry="6" fill={`url(#${patId})`} />

      {/* Left Coupe Glass */}
      <g transform="rotate(-14 38 66)">
        <path d="M21 44H55C55 57 47 64 38 64C29 64 21 57 21 44Z" fill="#FFF7EB" stroke="#1C1917" strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M23 50C31 53 45 53 53 50C51 58 45 62 38 62C31 62 25 58 23 50Z" fill="#E8AE3E" stroke="#1C1917" strokeWidth="2" />
        <line x1="38" y1="64" x2="38" y2="91" stroke="#1C1917" strokeWidth="3.2" strokeLinecap="round" />
        <ellipse cx="38" cy="92" rx="12" ry="3.5" fill="#FFF7EB" stroke="#1C1917" strokeWidth="3" />
      </g>

      {/* Right Coupe Glass */}
      <g transform="rotate(14 82 66)">
        <path d="M65 44H99C99 57 91 64 82 64C73 64 65 57 65 44Z" fill="#FFF7EB" stroke="#1C1917" strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M67 50C75 53 89 53 97 50C95 58 89 62 82 62C75 62 69 58 67 50Z" fill="#DE5D74" stroke="#1C1917" strokeWidth="2" />
        <line x1="82" y1="64" x2="82" y2="91" stroke="#1C1917" strokeWidth="3.2" strokeLinecap="round" />
        <ellipse cx="82" cy="92" rx="12" ry="3.5" fill="#FFF7EB" stroke="#1C1917" strokeWidth="3" />
      </g>

      {/* Clink Spark Burst & Bubbles */}
      <path d="M60 15L63.5 24.5L73 28L63.5 31.5L60 41L56.5 31.5L47 28L56.5 24.5Z" fill="#FFF7EB" stroke="#1C1917" strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="44" cy="24" r="3" fill="#E8AE3E" stroke="#1C1917" strokeWidth="1.8" />
      <circle cx="77" cy="23" r="2.6" fill="#D94E34" stroke="#1C1917" strokeWidth="1.6" />
      <circle cx="60" cy="11" r="2" fill="#1C1917" />
    </SvgArtFrame>
  );
}

// 7. Vintage Vinyl Record (Shared Rhythm, Music, Kitchen Dancing)
export function VinylRecordIllustration({ size = 116, className = '' }) {
  const patId = `vinylDot_${useId().replace(/:/g, '')}`;
  return (
    <SvgArtFrame size={size} motionClass="mascot-sway" className={className} label="Vintage vinyl LP record with coral label and tonearm">
      <defs>
        <HalftonePattern id={patId} opacity={0.18} />
      </defs>

      {/* Disc Shadow */}
      <circle cx="59" cy="63" r="41" fill={`url(#${patId})`} />

      {/* Outer Black Vinyl Disc */}
      <circle cx="55" cy="60" r="40" fill="#292421" stroke="#1C1917" strokeWidth="3.2" />
      {/* Groove Rings */}
      <circle cx="55" cy="60" r="32" stroke="#534B45" strokeWidth="1.6" />
      <circle cx="55" cy="60" r="24" stroke="#534B45" strokeWidth="1.6" />
      {/* Paper Gloss Arc */}
      <path d="M26 42C32 30 43 24 55 24" stroke="#FFF7EB" strokeWidth="2.4" strokeOpacity="0.45" strokeLinecap="round" />

      {/* Terracotta Record Center Label */}
      <circle cx="55" cy="60" r="15" fill="#D94E34" stroke="#1C1917" strokeWidth="2.8" />
      <circle cx="55" cy="60" r="4" fill="#FFF7EB" stroke="#1C1917" strokeWidth="2.4" />

      {/* Tonearm Pivot & Needle */}
      <circle cx="99" cy="28" r="7" fill="#E8AE3E" stroke="#1C1917" strokeWidth="3" />
      <path d="M97 34L86 67L75 74" stroke="#FFF7EB" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M97 34L86 67L75 74" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="69" y="70" width="9" height="6" rx="2" transform="rotate(-30 73 73)" fill="#1C1917" />

      {/* Music Note */}
      <path d="M23 27V17L32 15V24" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20.5" cy="27" r="2.8" fill="#E8AE3E" stroke="#1C1917" strokeWidth="1.8" />
      <circle cx="29.5" cy="24.5" r="2.8" fill="#E8AE3E" stroke="#1C1917" strokeWidth="1.8" />
    </SvgArtFrame>
  );
}

// 8. Polaroid Photo (Memories, Nostalgia)
export function PolaroidPhotoIllustration({ size = 116, className = '' }) {
  const patId = `polarDot_${useId().replace(/:/g, '')}`;
  return (
    <SvgArtFrame size={size} motionClass="mascot-glide" className={className} label="Sunset Polaroid photo held by wooden clothespin">
      <defs>
        <HalftonePattern id={patId} opacity={0.18} />
      </defs>

      <g transform="rotate(-5 60 64)">
        {/* Shadow */}
        <rect x="26" y="30" width="72" height="80" rx="5" fill={`url(#${patId})`} />
        {/* Frame */}
        <rect x="23" y="26" width="72" height="80" rx="5" fill="#FFF7EB" stroke="#1C1917" strokeWidth="3.2" />
        {/* Sky Window */}
        <rect x="30" y="33" width="58" height="50" rx="3" fill="#F4D392" stroke="#1C1917" strokeWidth="2.6" />
        {/* Sun & Rolling Hills */}
        <circle cx="67" cy="48" r="8" fill="#D94E34" stroke="#1C1917" strokeWidth="2.2" />
        <path d="M30 69C42 58 55 60 66 69C75 63 82 63 88 68V83H30V69Z" fill="#387B6A" stroke="#1C1917" strokeWidth="2.4" strokeLinejoin="round" />
        {/* Handwritten Caption Squiggle */}
        <path d="M40 95C48 93 58 97 76 94" stroke="#1C1917" strokeWidth="2.2" strokeLinecap="round" />
        {/* Clothespin on Top */}
        <rect x="52" y="12" width="14" height="22" rx="3" fill="#E8AE3E" stroke="#1C1917" strokeWidth="2.8" />
        <line x1="59" y1="12" x2="59" y2="34" stroke="#1C1917" strokeWidth="2" />
      </g>
    </SvgArtFrame>
  );
}

// 9. Paper Airplane (Distance, Playful Messages)
export function PaperAirplaneIllustration({ size = 116, className = '' }) {
  const patId = `planeDot_${useId().replace(/:/g, '')}`;
  return (
    <SvgArtFrame size={size} motionClass="mascot-flight" className={className} label="Paper airplane flying along a dotted ink loop">
      <defs>
        <HalftonePattern id={patId} opacity={0.16} />
      </defs>

      {/* Looping Flight Path */}
      <path
        d="M16 95C29 98 42 90 39 78C36 69 24 72 26 82C28 92 47 86 58 72"
        stroke="#1C1917"
        strokeWidth="2.6"
        strokeDasharray="4 4.5"
        strokeLinecap="round"
      />

      {/* Paper Airplane Body */}
      <path
        d="M22 44L99 24L74 87L56 68L22 44Z"
        fill="#FFF7EB"
        stroke="#1C1917"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Inner Wing Fold */}
      <path
        d="M47 62L99 24L56 68L51 83L47 62Z"
        fill="#D94E34"
        stroke="#1C1917"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Subtle Underside Dots */}
      <path d="M51 83L64 76L56 68Z" fill={`url(#${patId})`} stroke="#1C1917" strokeWidth="2.4" strokeLinejoin="round" />

      <circle cx="96" cy="59" r="2.2" fill="#E8AE3E" stroke="#1C1917" strokeWidth="1.4" />
    </SvgArtFrame>
  );
}

// 10. Antique Skeleton Key (Trust, Vulnerability)
export function AntiqueKeyIllustration({ size = 116, className = '' }) {
  const patId = `keyDot_${useId().replace(/:/g, '')}`;
  return (
    <SvgArtFrame size={size} motionClass="mascot-sway" className={className} label="Antique golden heart skeleton key illustration">
      <defs>
        <HalftonePattern id={patId} opacity={0.16} />
      </defs>

      <g transform="rotate(-38 60 60)">
        {/* Shadow halo */}
        <circle cx="34" cy="60" r="19" fill={`url(#${patId})`} />

        {/* Heart Bow */}
        <path
          d="M43 60C43 60 22 46 22 33C22 24 29 19 36 19C41 19 44 22 45 26C46 22 49 19 54 19C61 19 68 24 68 33C68 46 47 60 47 60Z"
          transform="rotate(-90 45 40) translate(-20 -12)"
          fill="#E8AE3E"
          stroke="#1C1917"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Inner Cutout */}
        <circle cx="31" cy="54" r="4.5" fill="#FFF7EB" stroke="#1C1917" strokeWidth="2.4" />
        <circle cx="31" cy="66" r="4.5" fill="#FFF7EB" stroke="#1C1917" strokeWidth="2.4" />

        {/* Shaft & Collar */}
        <rect x="46" y="55" width="49" height="10" rx="4" fill="#E8AE3E" stroke="#1C1917" strokeWidth="3.2" />
        <rect x="52" y="51" width="6" height="18" rx="2.5" fill="#FFF7EB" stroke="#1C1917" strokeWidth="2.6" />

        {/* Key Bit Teeth */}
        <path
          d="M78 65V81H85V74H90V81H96V65"
          fill="#D94E34"
          stroke="#1C1917"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>

      {/* Sparkles */}
      <path d="M84 22L86 27L91 29L86 31L84 36L82 31L77 29L82 27Z" fill="#FFF7EB" stroke="#1C1917" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="32" cy="92" r="2.2" fill="#1C1917" />
    </SvgArtFrame>
  );
}

// 11. Crescent Moon & Star (Midnight Talks, Pillow Talk)
export function CrescentMoonIllustration({ size = 116, className = '' }) {
  const patId = `moonDot_${useId().replace(/:/g, '')}`;
  return (
    <SvgArtFrame size={size} motionClass="mascot-glide" className={className} label="Golden crescent moon cradling a twinkling star">
      <defs>
        <HalftonePattern id={patId} opacity={0.16} />
      </defs>

      <path
        d="M64 16C42 18 24 37 24 61C24 85 44 103 69 101C82 100 93 93 99 83C85 88 68 82 60 67C52 52 55 32 69 20C67 18 65 17 64 16Z"
        fill="#E8AE3E"
      />
      <path
        d="M62 20C44 24 31 41 32 61C33 77 44 90 59 95C46 86 39 71 41 53C43 38 51 27 62 20Z"
        fill="#FFF7EB"
        fillOpacity="0.65"
      />
      <path
        d="M52 84C64 96 84 97 97 84C84 88 68 84 58 72C54 76 52 80 52 84Z"
        fill={`url(#${patId})`}
      />
      <path
        d="M64 16C42 18 24 37 24 61C24 85 44 103 69 101C82 100 93 93 99 83C85 88 68 82 60 67C52 52 55 32 69 20C67 18 65 17 64 16Z"
        stroke="#1C1917"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M84 40L88.2 50.8L99 55L88.2 59.2L84 70L79.8 59.2L69 55L79.8 50.8Z"
        fill="#FFF7EB"
        stroke="#1C1917"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M93 22L95 27L100 29L95 31L93 36L91 31L86 29L91 27Z"
        fill="#D94E34"
        stroke="#1C1917"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="30" r="2.2" fill="#1C1917" />
      <circle cx="102" cy="70" r="2" fill="#D94E34" stroke="#1C1917" strokeWidth="1.2" />
      <circle cx="36" cy="96" r="1.8" fill="#1C1917" />
    </SvgArtFrame>
  );
}

// 12. Vintage Hourglass (Presence, Slow Moments)
export function HourglassIllustration({ size = 116, className = '' }) {
  const patId = `glassSand_${useId().replace(/:/g, '')}`;
  return (
    <SvgArtFrame size={size} motionClass="mascot-breathe" className={className} label="Vintage wooden hourglass with flowing golden sand">
      <defs>
        <HalftonePattern id={patId} opacity={0.18} />
      </defs>

      {/* Glass Bulbs */}
      <path
        d="M40 28H80C80 45 64 54 64 60C64 66 80 75 80 92H40C40 75 56 66 56 60C56 54 40 45 40 28Z"
        fill="#FFF7EB"
        stroke="#1C1917"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Top Sand Pool */}
      <path d="M44 37C50 40 70 40 76 37C73 48 63 53 60 56C57 53 47 48 44 37Z" fill="#E8AE3E" stroke="#1C1917" strokeWidth="2" />
      {/* Trickling Sand Stream */}
      <line x1="60" y1="58" x2="60" y2="79" stroke="#E8AE3E" strokeWidth="2.8" strokeDasharray="3 3" strokeLinecap="round" />
      {/* Bottom Sand Mound */}
      <path d="M43 91C45 81 54 78 60 78C66 78 75 81 77 91Z" fill="#E8AE3E" stroke="#1C1917" strokeWidth="2" />

      {/* Twin Side Pillars */}
      <line x1="34" y1="28" x2="34" y2="92" stroke="#1C1917" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="86" y1="28" x2="86" y2="92" stroke="#1C1917" strokeWidth="3.2" strokeLinecap="round" />

      {/* Terracotta Wooden Caps */}
      <rect x="28" y="19" width="64" height="10" rx="4" fill="#D94E34" stroke="#1C1917" strokeWidth="3.2" />
      <rect x="28" y="91" width="64" height="10" rx="4" fill="#D94E34" stroke="#1C1917" strokeWidth="3.2" />
      {/* Glass Highlight */}
      <path d="M45 33C46 39 49 44 52 47" stroke="#1C1917" strokeWidth="2" strokeOpacity="0.3" strokeLinecap="round" />
      <circle cx="60" cy="12" r="2" fill="#1C1917" />
    </SvgArtFrame>
  );
}

/**
 * 12 Instant Vector Comic Spot Illustrations
 */
export const ROMANTIC_HERO_MASCOTS = [
  CozyCoffeeCupsIllustration,
  MatchSparkIllustration,
  CandleFlameIllustration,
  FoldedLetterIllustration,
  ConstellationIllustration,
  ClinkingGlassesIllustration,
  VinylRecordIllustration,
  PolaroidPhotoIllustration,
  PaperAirplaneIllustration,
  AntiqueKeyIllustration,
  CrescentMoonIllustration,
  HourglassIllustration
];

// Aliases for seamless backwards compatibility
export const IntertwinedHandsIllustration = CozyCoffeeCupsIllustration;
export const GentleEmbraceIllustration = CandleFlameIllustration;
export const ProfileWhisperIllustration = FoldedLetterIllustration;
export const LeaningShouldersIllustration = ConstellationIllustration;
export const HeartKeyholeIllustration = AntiqueKeyIllustration;
export const BotanicalBloomIllustration = HourglassIllustration;

export const NeedleMascot = CozyCoffeeCupsIllustration;
export const GhostMascot = CandleFlameIllustration;
export const PizzaMascot = FoldedLetterIllustration;
export const SkiMasksMascot = ConstellationIllustration;
export const BleichmonsterMascot = AntiqueKeyIllustration;
export const MittenMascot = CozyCoffeeCupsIllustration;
export const MatchstickMascot = MatchSparkIllustration;
export const TinCanTelephoneMascot = PaperAirplaneIllustration;
export const TeacupMascot = CozyCoffeeCupsIllustration;
export const PolaroidCameraMascot = PolaroidPhotoIllustration;
export const ClinkingGlassesMascot = ClinkingGlassesIllustration;
export const HeartPadlockMascot = AntiqueKeyIllustration;
export const HoodsMascot = ConstellationIllustration;
export const MeltingMascot = CandleFlameIllustration;
export const HandsMascot = CozyCoffeeCupsIllustration;
export const FlightMascot = PaperAirplaneIllustration;
export const CatPawMascot = PolaroidPhotoIllustration;
export const LoveLetterMascot = FoldedLetterIllustration;
export const HourglassMascot = HourglassIllustration;
export const CandleMascot = CandleFlameIllustration;

/**
 * Powder blue palette (#A8CEEB),
 * warm apricot for wildcards (#F5D0A8),
 * pistachio mint for vote cards (#B8E4D0).
 */
export function getCardThemeColor(question) {
  if (!question) return '#A8CEEB';
  if (question.isWildcard || (question.id && question.id.startsWith('wildcard'))) {
    return '#F5D0A8';
  }
  if (question.isVoteCard || question.category === 'VOTE' || question.id?.startsWith('vote-')) {
    return '#B8E4D0';
  }
  return '#A8CEEB';
}

export function getCardStickerLabel(question) {
  if (!question) return 'BETWEEN';
  if (question.isWildcard || question.id?.startsWith('wildcard')) {
    return '★ WILDCARD · ASK ANYTHING ★';
  }
  if (question.isVoteCard || question.category === 'VOTE' || question.id?.startsWith('vote-')) {
    return "★ VOTE · WHO'S MORE LIKELY ★";
  }
  if (question.isMystery || question.category === 'MYSTERY') {
    return `SECRET · FROM ${question.author ? question.author.toUpperCase() : 'PARTNER'}`;
  }
  const cat = (question.category || '').toUpperCase();
  if (cat === 'US') return 'BETWEEN US';
  if (cat === 'CONFLICT') return 'RESOLUTION';
  return cat || 'CONNECTION';
}

export function getCardMascot(category = '', questionId = '', _depth = 1) {
  const cat = (category || '').toUpperCase();
  const id = (questionId || '').toUpperCase();

  if (id.includes('WILDCARD') || cat.includes('SPARK')) {
    return MatchSparkIllustration;
  }
  if (cat === 'VOTE' || id.startsWith('VOTE-')) {
    return ClinkingGlassesIllustration;
  }
  if (id.includes('MIDNIGHT') || cat.includes('INTIM') || cat.includes('DEEP')) {
    return CandleFlameIllustration;
  }
  if (cat.includes('TEA') || cat.includes('COFFEE') || cat.includes('WARM') || cat.includes('HABIT') || cat.includes('DAILY')) {
    return CozyCoffeeCupsIllustration;
  }
  if (cat.includes('CHEM') || cat.includes('PLAY') || cat.includes('DATE') || cat.includes('CHEERS')) {
    return ClinkingGlassesIllustration;
  }
  if (cat.includes('LETTER') || cat.includes('WRITE') || cat.includes('CONFESS') || cat.includes('UNSPOKEN')) {
    return FoldedLetterIllustration;
  }
  if (cat.includes('DREAM') || cat.includes('FUTURE') || cat.includes('STARRY') || cat.includes('GOAL')) {
    return ConstellationIllustration;
  }
  if (cat.includes('MUSIC') || cat.includes('DANCE') || cat.includes('VIBE') || cat.includes('FUN')) {
    return VinylRecordIllustration;
  }
  if (cat.includes('MEMOR') || cat.includes('PAST') || cat.includes('FIRST') || cat.includes('MOMENT')) {
    return PolaroidPhotoIllustration;
  }
  if (cat.includes('DISTANCE') || cat.includes('THOUGHT') || cat.includes('TRAVEL') || cat.includes('MESSAGE')) {
    return PaperAirplaneIllustration;
  }
  if (cat.includes('SECRET') || cat.includes('TRUST') || cat.includes('VULNER') || cat.includes('TRUTH')) {
    return AntiqueKeyIllustration;
  }
  if (cat.includes('NIGHT') || cat.includes('BED') || cat.includes('SLEEP') || cat.includes('MOON')) {
    return CrescentMoonIllustration;
  }
  if (cat.includes('TIME') || cat.includes('GROW') || cat.includes('SLOW') || cat.includes('PRESENT')) {
    return HourglassIllustration;
  }

  let hash = 0;
  const seed = (id || cat || 'BETWEEN');
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0;
  }
  const safeHash = Math.abs(hash);
  return ROMANTIC_HERO_MASCOTS[safeHash % ROMANTIC_HERO_MASCOTS.length];
}
