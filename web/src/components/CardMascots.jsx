import React from 'react';

/**
 * ============================================================================
 * COMIC-BOOK SPOT ILLUSTRATIONS (NANO BANANA EDITION)
 * Modern indie graphic-novel / vintage Sunday comic spot illustrations
 * with bold charcoal outlines (#1C1917), warm cel-shaded colors, halftone
 * dot shadows, and clean transparent alpha cutouts built for tabletop cards.
 * ============================================================================
 */

function ComicSpotArt({ src, alt, size = 116, motionClass = '', className = '' }) {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      draggable={false}
      loading="eager"
      decoding="async"
      className={`mascot-animated ${motionClass} ${className}`.trim()}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        objectFit: 'contain',
        filter: 'drop-shadow(0 6px 14px rgba(28, 25, 23, 0.14))',
        userSelect: 'none',
        pointerEvents: 'none',
        outline: 'none'
      }}
    />
  );
}

function createComicMascot(src, alt, motionClass) {
  function ComicIllustration({ size = 116, className = '' }) {
    return (
      <ComicSpotArt
        src={src}
        alt={alt}
        size={size}
        motionClass={motionClass}
        className={className}
      />
    );
  }
  ComicIllustration.imageSrc = src;
  return ComicIllustration;
}

// 1. Cozy Coffee Cups (Conversations, Morning Talks, Safe Warmth)
export const CozyCoffeeCupsIllustration = createComicMascot(
  '/illustrations/comic-coffee-cups.png',
  'Two cozy coffee mugs with heart-shaped steam comic illustration',
  'mascot-cup'
);

// 2. Matchstick Spark (Wildcard / The First Spark / Chemistry)
export const MatchSparkIllustration = createComicMascot(
  '/illustrations/comic-match-spark.png',
  'Igniting matchstick with comic flame burst illustration',
  'mascot-spark'
);

// 3. Candle Flame (Midnight Whispers, Stillness, Warmth)
export const CandleFlameIllustration = createComicMascot(
  '/illustrations/comic-candle-flame.png',
  'Warm melting candle in brass saucer comic illustration',
  'mascot-candle'
);

// 4. Folded Letter (Unspoken Thoughts, Confessions, Words)
export const FoldedLetterIllustration = createComicMascot(
  '/illustrations/comic-folded-letter.png',
  'Love letter envelope sealed with coral heart wax stamp comic illustration',
  'mascot-glide'
);

// 5. Star Constellation (Destiny, Dreams, Future Together)
export const ConstellationIllustration = createComicMascot(
  '/illustrations/comic-constellation.png',
  'Golden star constellation forming a heart arc with comic comet',
  'mascot-glide'
);

// 6. Clinking Coupe Glasses (Chemistry, Celebration, Date Night)
export const ClinkingGlassesIllustration = createComicMascot(
  '/illustrations/comic-clinking-glasses.png',
  'Two clinking champagne coupe glasses with comic starburst',
  'mascot-spark'
);

// 7. Vintage Vinyl Record (Shared Rhythm, Music, Kitchen Dancing)
export const VinylRecordIllustration = createComicMascot(
  '/illustrations/comic-vinyl-record.png',
  'Vintage vinyl record with coral center label and turntable needle comic illustration',
  'mascot-sway'
);

// 8. Polaroid Photo (Memories, Captured Moments, Nostalgia)
export const PolaroidPhotoIllustration = createComicMascot(
  '/illustrations/comic-polaroid-photo.png',
  'Sunset Polaroid snapshot held by clothespin comic illustration',
  'mascot-glide'
);

// 9. Paper Airplane (Messages Across Distance, Playful Love, Unspoken Thoughts)
export const PaperAirplaneIllustration = createComicMascot(
  '/illustrations/comic-paper-airplane.png',
  'Origami paper airplane trailing a dashed heart loop comic illustration',
  'mascot-flight'
);

// 10. Antique Skeleton Key (Trust, Unlocking Deeper Layers, Emotional Safety)
export const AntiqueKeyIllustration = createComicMascot(
  '/illustrations/comic-antique-key.png',
  'Antique golden heart skeleton key with sparkles comic illustration',
  'mascot-sway'
);

// 11. Crescent Moon & Star (Midnight Conversations, Pillow Talk, Dreams)
// Styled in the same bold charcoal ink & cel-shaded comic halftone palette
export function CrescentMoonIllustration({ size = 116, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`mascot-animated mascot-glide ${className}`.trim()}
      style={{
        filter: 'drop-shadow(0 6px 14px rgba(28, 25, 23, 0.14))',
        userSelect: 'none'
      }}
      role="img"
      aria-label="Golden crescent moon cradling a twinkling star comic illustration"
    >
      <defs>
        <pattern id="moonHalftone" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#1C1917" fillOpacity="0.16" />
        </pattern>
      </defs>

      {/* Outer Crescent Moon Base Cel Fill */}
      <path
        d="M64 16C42 18 24 37 24 61C24 85 44 103 69 101C82 100 93 93 99 83C85 88 68 82 60 67C52 52 55 32 69 20C67 18 65 17 64 16Z"
        fill="#E5A93C"
      />
      {/* Warm Cream Highlight Ridge */}
      <path
        d="M62 20C44 24 31 41 32 61C33 77 44 90 59 95C46 86 39 71 41 53C43 38 51 27 62 20Z"
        fill="#FFF7EC"
        fillOpacity="0.65"
      />
      {/* Subtle Comic Halftone Shadow */}
      <path
        d="M52 84C64 96 84 97 97 84C84 88 68 84 58 72C54 76 52 80 52 84Z"
        fill="url(#moonHalftone)"
      />
      {/* Bold Hand-Inked Charcoal Contour */}
      <path
        d="M64 16C42 18 24 37 24 61C24 85 44 103 69 101C82 100 93 93 99 83C85 88 68 82 60 67C52 52 55 32 69 20C67 18 65 17 64 16Z"
        stroke="#1C1917"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Twinkling Four-Point Comic Star */}
      <path
        d="M84 40L88.2 50.8L99 55L88.2 59.2L84 70L79.8 59.2L69 55L79.8 50.8Z"
        fill="#FFF7EC"
        stroke="#1C1917"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Mini Coral-Gold Sparkle */}
      <path
        d="M93 22L95 27L100 29L95 31L93 36L91 31L86 29L91 27Z"
        fill="#D94E34"
        stroke="#1C1917"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Comic Ink Dots */}
      <circle cx="24" cy="30" r="2.2" fill="#1C1917" />
      <circle cx="102" cy="70" r="2" fill="#D94E34" stroke="#1C1917" strokeWidth="1.2" />
      <circle cx="36" cy="96" r="1.8" fill="#1C1917" />
    </svg>
  );
}

// 12. Vintage Hourglass (Presence, Stillness, Precious Time Together)
export const HourglassIllustration = createComicMascot(
  '/illustrations/comic-hourglass.png',
  'Vintage terracotta wood hourglass with golden sand comic illustration',
  'mascot-breathe'
);

/**
 * 12 Unified Indie Comic Card Illustrations
 */
export const ROMANTIC_HERO_MASCOTS = [
  CozyCoffeeCupsIllustration,   // 0: Morning talks, warmth
  MatchSparkIllustration,        // 1: The first spark, chemistry
  CandleFlameIllustration,       // 2: Midnight whispers, stillness
  FoldedLetterIllustration,      // 3: Unspoken thoughts, confessions
  ConstellationIllustration,     // 4: Destiny, future, dreams
  ClinkingGlassesIllustration,   // 5: Celebration, date night
  VinylRecordIllustration,       // 6: Music, slow dance in kitchen
  PolaroidPhotoIllustration,     // 7: Memories, captured moments
  PaperAirplaneIllustration,     // 8: Messages, thoughts across distance
  AntiqueKeyIllustration,        // 9: Trust, unlocking vulnerability
  CrescentMoonIllustration,      // 10: Pillow talk, bedtime dreams
  HourglassIllustration          // 11: Presence, time standing still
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
 * Powder blue palette matching the photo reference (#A8CEEB),
 * with warm golden apricot for wildcards (#F5D0A8).
 */
export function getCardThemeColor(question) {
  if (!question) return '#A8CEEB';
  if (question.isWildcard || (question.id && question.id.startsWith('wildcard'))) {
    return '#F5D0A8'; // Soft Peach Gold for Wildcard
  }
  if (question.isVoteCard || question.category === 'VOTE' || question.id?.startsWith('vote-')) {
    return '#B8E4D0'; // Fresh Pistachio Mint for Blind Vote Cards
  }
  return '#A8CEEB'; // Signature Powder Blue
}

/**
 * Clean, punchy sticker label matching the reference card's white pill strip.
 */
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

/**
 * Intelligent selector pairing each question with its comic spot illustration.
 */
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
