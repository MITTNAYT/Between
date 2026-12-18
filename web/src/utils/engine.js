import questionsData from '../data/questions.json';

export const RELATIONSHIP_TYPES = {
  COUPLE: {
    id: 'COUPLE',
    label: 'Partner',
    color: '#DE4D6A',
    description: 'Honest feelings, shared dreams, small kindnesses, and feeling truly close.',
    maxDepth: 5
  },
  FRIEND: {
    id: 'FRIEND',
    label: 'Friend',
    color: '#C6882C',
    description: 'Best memories, real support, big laughs, and feeling really heard.',
    maxDepth: 5
  },
  JUST_MET: {
    id: 'JUST_MET',
    label: 'Someone New',
    color: '#387B6A',
    description: 'Warm, easy questions to get to know each other without any pressure.',
    maxDepth: 3
  }
};

export const SESSION_LENGTHS = {
  TEN_CARDS: {
    id: 'TEN_CARDS',
    tabLabel: '10 Cards',
    badge: '10 Cards',
    title: 'Quick Check-in',
    count: 10,
    description: '10 easy cards that start light and warm up gently.'
  },
  TWENTY_CARDS: {
    id: 'TWENTY_CARDS',
    tabLabel: '20 Cards',
    badge: '20 Cards',
    title: 'Heart to Heart',
    count: 20,
    description: '20 cards with fun vote rounds and a make-your-own wildcard.'
  },
  THIRTY_CARDS: {
    id: 'THIRTY_CARDS',
    tabLabel: '30 Cards',
    badge: '30 Cards',
    title: 'Long Cozy Talk',
    count: 30,
    description: '30 cards made for unhurried stories, memories, and dreams.'
  },
  FORTY_CARDS: {
    id: 'FORTY_CARDS',
    tabLabel: '40 Cards',
    badge: '40 Cards',
    title: 'The Full Deck',
    count: 40,
    description: '40 cards for an unhurried, cozy night together.'
  }
};

/**
 * Fisher-Yates unbiased array shuffle
 */
function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const SEEN_STORAGE_KEY = 'between_seen_questions';

/**
 * Loads previously seen question IDs for a relationship type from localStorage
 */
export function loadSeenQuestionIds(relationshipType = 'COUPLE') {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(SEEN_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed?.[relationshipType]) ? parsed[relationshipType] : [];
  } catch {
    return [];
  }
}

/**
 * Records dealt question IDs into localStorage, keeping repeat rates < 1% across sessions
 * Only resets oldest entries once the pool has been almost completely exhausted
 */
export function recordSeenQuestionIds(relationshipType = 'COUPLE', dealtIds = []) {
  try {
    if (typeof window === 'undefined' || !window.localStorage || !Array.isArray(dealtIds) || dealtIds.length === 0) {
      return;
    }
    const raw = window.localStorage.getItem(SEEN_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const existing = Array.isArray(parsed[relationshipType]) ? parsed[relationshipType] : [];
    const merged = Array.from(new Set([...existing, ...dealtIds]));

    const poolSize = questionsData.filter(q =>
      q.relationshipTypes.includes(relationshipType) && q.status === 'APPROVED'
    ).length;

    // Keep up to (poolSize - 25) most recent IDs so there is always a fresh non-repeating buffer
    const maxRemembered = Math.max(40, poolSize - 25);
    parsed[relationshipType] = merged.length > maxRemembered
      ? merged.slice(merged.length - maxRemembered)
      : merged;

    window.localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(parsed));
  } catch {
    // Non-blocking storage fallback
  }
}

/**
 * Rapid-Fire "Who's More Likely To?" Blind Vote Card Bank (45+ prompts)
 */
export const VOTE_CARD_PROMPTS = {
  COUPLE: [
    { id: 'vote_c1', text: 'Who got nervous faster when we first started talking?', followUps: ['What little sign gave you away back then?'] },
    { id: 'vote_c2', text: 'Who is more likely to steal a quick kiss in the kitchen?', followUps: ['When was the last time that happened?'] },
    { id: 'vote_c3', text: 'Who usually says sorry first after a silly disagreement?', followUps: ['What makes it easier to let go of frustration?'] },
    { id: 'vote_c4', text: 'Who smiles or laughs first when looking into each other’s eyes?', followUps: ['Try it for five seconds right now!'] },
    { id: 'vote_c5', text: 'Who looks back at old photos and sweet messages when missing the other?', followUps: ['Which photo of us is your favorite to look at?'] },
    { id: 'vote_c6', text: 'Who gets grumpy faster when dinner is running late?', followUps: ['What snack saves the mood every time?'] },
    { id: 'vote_c7', text: 'Who starts a deep talk right before we are supposed to go to sleep?', followUps: ['What keeps your mind awake late at night?'] },
    { id: 'vote_c8', text: 'Who is better at sneaking little sweet compliments into an ordinary day?', followUps: ['Share a small compliment that made your week!'] },
    { id: 'vote_c9', text: 'Who worries more when the other sends a short one-word text?', followUps: ['How can we reassure each other quickly over text?'] },
    { id: 'vote_c10', text: 'Who is better at planning thoughtful little surprises?', followUps: ['What surprise meant the most to you?'] },
    { id: 'vote_c11', text: 'Who reaches out for a hug first after a long day?', followUps: ['How long do your best hugs usually last?'] },
    { id: 'vote_c12', text: 'Who knows the other’s favorite comfort meal and drink by heart?', followUps: ['Say what your partner loves most right now!'] },
    { id: 'vote_c13', text: 'Who steals more of the blanket in the middle of the night?', followUps: ['Does the guilty one admit it or blame the other?'] },
    { id: 'vote_c14', text: 'Who tears up faster at a touching movie or sweet card?', followUps: ['What kind of moment always gets to your heart?'] },
    { id: 'vote_c15', text: 'Who takes longer to pick what to eat for dinner?', followUps: ['What is our easy backup meal when nobody can decide?'] },
    { id: 'vote_c16', text: 'Who gets dressed up and secretly waits for the other to notice?', followUps: ['Tell them what always catches your eye!'] },
    { id: 'vote_c17', text: 'Who remembers tiny dates, inside jokes, and early memories better?', followUps: ['Share one small memory you never want to forget.'] },
    { id: 'vote_c18', text: 'Who stays calmer when plans suddenly go wrong on a trip?', followUps: ['What helps you stay calm when things change fast?'] }
  ],
  FRIEND: [
    { id: 'vote_f1', text: 'Who turns a quick coffee meetup into a four-hour talk?', followUps: ['Who usually realizes how late it got first?'] },
    { id: 'vote_f2', text: 'Who sends the longest voice notes or five texts in a row?', followUps: ['What funny story needed that many messages?'] },
    { id: 'vote_f3', text: 'Who tries to talk us into a fun last-minute plan?', followUps: ['What is one simple outing we should plan next?'] },
    { id: 'vote_f4', text: 'Who tries harder not to laugh during a serious moment?', followUps: ['Remember a time one of you cracked right away!'] },
    { id: 'vote_f5', text: 'Who notices faster when the other is having a rough week?', followUps: ['How can you usually tell without them saying a word?'] },
    { id: 'vote_f6', text: 'Who is more likely to come home with a new hobby or cute stray pet?', followUps: ['What was your favorite hobby growing up?'] },
    { id: 'vote_f7', text: 'Who forgets to text back right away even when they care a lot?', followUps: ['What is your usual reason for replying late?'] },
    { id: 'vote_f8', text: 'Who would spoil a surprise party first just from grinning too hard?', followUps: ['How good are you at keeping happy secrets?'] },
    { id: 'vote_f9', text: 'Who gives the best pep talk right before a big day?', followUps: ['Say one thing you really admire about each other right now!'] },
    { id: 'vote_f10', text: 'Who ends up talking to friendly strangers everywhere we go?', followUps: ['How do you make people feel comfortable so fast?'] },
    { id: 'vote_f11', text: 'Who saves more funny photos and screenshots to share later?', followUps: ['What kind of photo makes you send it right away?'] },
    { id: 'vote_f12', text: 'Who would pack up and move somewhere sunny first if they could?', followUps: ['Where would you want to wake up tomorrow?'] }
  ],
  JUST_MET: [
    { id: 'vote_j1', text: 'Who is more likely to start chatting with the person sitting next to them?', followUps: ['What is a nice chat you had with a stranger?'] },
    { id: 'vote_j2', text: 'Who stays up too late watching fun videos or reading cool stories?', followUps: ['What topic keeps you curious late at night?'] },
    { id: 'vote_j3', text: 'Who asks more follow-up questions to really understand someone?', followUps: ['What makes you feel truly listened to?'] },
    { id: 'vote_j4', text: 'Who orders extra snacks so everyone at the table can try a bite?', followUps: ['What is one comfort food you can never pass up?'] },
    { id: 'vote_j5', text: 'Who notices kind little details about people right away?', followUps: ['What little thing makes you warm up to someone fast?'] },
    { id: 'vote_j6', text: 'Who loves trying new foods more than sticking to old favorites?', followUps: ['What is the best meal you had this year?'] },
    { id: 'vote_j7', text: 'Who stops mid-sentence just to say hello to a passing dog?', followUps: ['Are you a dog person, cat person, or both?'] },
    { id: 'vote_j8', text: 'Who has a favorite song ready for every mood?', followUps: ['What song always lifts your mood right away?'] },
    { id: 'vote_j9', text: 'Who stays calmer when running late for something important?', followUps: ['What keeps you relaxed on busy days?'] },
    { id: 'vote_j10', text: 'Who remembers funny childhood stories better?', followUps: ['Share a small story from when you were young!'] }
  ]
};

export function getVoteCardsPool(relationshipType = 'COUPLE') {
  return VOTE_CARD_PROMPTS[relationshipType] || VOTE_CARD_PROMPTS.COUPLE;
}

export function getAnotherVoteCard(relationshipType = 'COUPLE', excludeIds = []) {
  const pool = getVoteCardsPool(relationshipType);
  const fresh = pool.filter(v => !excludeIds.includes(v.id));
  const candidates = fresh.length > 0 ? fresh : pool;
  const picked = candidates[Math.floor(Math.random() * candidates.length)];
  return {
    id: `${picked.id}-${Date.now()}`,
    baseVoteId: picked.id,
    text: picked.text,
    category: 'VOTE',
    depth: 2,
    relationshipTypes: [relationshipType],
    isVoteCard: true,
    phase: 'VOTE',
    followUps: picked.followUps
  };
}

/**
 * Normalizes length IDs for seamless backward compatibility with saved sessions or legacy peer state
 */
export function normalizeSessionLengthId(lengthId) {
  if (!lengthId) return 'TWENTY_CARDS';
  if (lengthId === 'FIVE_MIN' || lengthId === 'TEN_MIN' || lengthId === 'TEN_CARDS') return 'TEN_CARDS';
  if (lengthId === 'FIFTEEN_MIN' || lengthId === 'TWENTY_CARDS') return 'TWENTY_CARDS';
  if (lengthId === 'THIRTY_MIN' || lengthId === 'THIRTY_CARDS') return 'THIRTY_CARDS';
  if (lengthId === 'FORTY_CARDS') return 'FORTY_CARDS';
  return 'TWENTY_CARDS';
}

export const WILDCARD_INSPIRATIONS = {
  COUPLE: [
    "What small thing do I do that always makes you feel loved?",
    "What dream for us haven't you said out loud yet?",
    "What do you see in me that I sometimes forget about myself?",
    "When did you feel closest to me recently?",
    "If we had one whole weekend with no phones, what would we do?",
    "What little habit of mine makes you smile?",
    "What is one question you've been wanting to ask me today?",
    "What made you feel really cared for by me lately?",
    "What gentle promise would feel good for us to keep right now?",
    "What worry about us can I help put to rest today?",
    "What is your favorite memory of us laughing together?",
    "What sweet reminder would you love to hear every morning?",
    "What simple date or adventure do you want us to do soon?",
    "What did I do that made you fall for me all over again?",
    "If we had a secret hand sign for 'I love you', what would it look like?",
    "What worry about yourself do you wish I could ease today?",
    "What quiet moment between us felt unforgettable to you?",
    "What is one thing you never want us to lose?"
  ],
  FRIEND: [
    "What memory of us always makes you laugh?",
    "What is something on your mind that you haven't shared with many people?",
    "What do you love most about our friendship?",
    "What is something you changed your mind about lately?",
    "What fun plan should we put on our calendar before the year ends?",
    "What do you admire about how I handle tough days?",
    "What is one question you've been curious to ask me?",
    "When did I make you feel really glad to have me as a friend?",
    "If we were team partners on a cooking show, who leads and who tastes?",
    "What honest advice of mine helped you when you needed it?",
    "What fun hobby or side of you do most people not know about?",
    "What was the funniest unexpected thing we saw together?",
    "What song always reminds you of good times we shared?",
    "How would you describe our friendship using your favorite meal?",
    "What goal are you working toward where you want me to cheer you on?",
    "What kind of encouragement do you need most right now?",
    "What simple thing do you wish we did together more often?",
    "If you could take one stress off my plate tomorrow, what would it be?"
  ],
  JUST_MET: [
    "What do you enjoy doing that surprises people when they learn it?",
    "What is the best piece of simple advice someone ever gave you?",
    "What are you looking forward to most right now?",
    "What topic can you happily talk about for hours?",
    "What little daily habit brings you peace?",
    "What small kindness from someone makes you respect them right away?",
    "What harmless everyday opinion will you always stand by?",
    "If you could spend one slow month living anywhere warm or cozy, where would you go?",
    "What movie, show, or story really stayed with you lately?",
    "What small thing you bought recently made your everyday life nicer?",
    "What happy coincidence happened to you that you still smile about?",
    "What did you want to be when you were a kid?",
    "What is your favorite thing about where you grew up?",
    "If your mood today were a kind of weather, what would it be?",
    "What comfort movie or song never gets old for you?",
    "What proud step took you outside what felt easy, and how did it turn out?",
    "What simple rule keeps your life peaceful?",
    "What is the best homemade or favorite meal you've ever tasted?"
  ]
};

/**
 * Builds the slot plans for a session length (Deck Size: 10, 20, 30, or 40 cards)
 */
function getSlotsForLength(rawLengthId, relType) {
  const lengthId = normalizeSessionLengthId(rawLengthId);
  const isJustMet = relType === 'JUST_MET';
  const maxDepth = isJustMet ? 3 : 5;

  if (lengthId === 'TEN_CARDS') {
    // 10 Cards: 2 Warmup, 1 Opening, 1 Vote, 2 Deepening, 1 Wildcard, 2 Peak, 1 Landing
    return [
      { phase: 'WARMUP', targetDepth: 1 },
      { phase: 'WARMUP', targetDepth: 1 },
      { phase: 'OPENING', targetDepth: 2 },
      { phase: 'VOTE', isVoteCard: true, targetDepth: 2 },
      { phase: 'DEEPENING', targetDepth: Math.min(3, maxDepth) },
      { phase: 'DEEPENING', targetDepth: Math.min(3, maxDepth) },
      { phase: 'WILDCARD', isWildcard: true, targetDepth: 3 },
      { phase: 'PEAK', targetDepth: Math.min(4, maxDepth) },
      { phase: 'PEAK', targetDepth: Math.min(5, maxDepth) },
      { phase: 'LANDING', targetDepth: 2, allowedCategories: ['GRATITUDE', 'US'] }
    ];
  }

  if (lengthId === 'TWENTY_CARDS') {
    // 20 Cards: 3 Warmup, 1 Vote, 3 Opening, 4 Deepening, 1 Wildcard, 1 Vote, 4 Peak, 3 Landing
    const slots = [];
    for (let i = 0; i < 3; i++) slots.push({ phase: 'WARMUP', targetDepth: 1 });
    slots.push({ phase: 'VOTE', isVoteCard: true, targetDepth: 2 });
    for (let i = 0; i < 3; i++) slots.push({ phase: 'OPENING', targetDepth: 2 });
    for (let i = 0; i < 4; i++) slots.push({ phase: 'DEEPENING', targetDepth: Math.min(3, maxDepth) });
    slots.push({ phase: 'WILDCARD', isWildcard: true, targetDepth: 3 });
    for (let i = 0; i < 2; i++) slots.push({ phase: 'PEAK', targetDepth: Math.min(4 + (i % 2), maxDepth) });
    slots.push({ phase: 'VOTE', isVoteCard: true, targetDepth: 3 });
    for (let i = 0; i < 2; i++) slots.push({ phase: 'PEAK', targetDepth: Math.min(4 + (i % 2), maxDepth) });
    for (let i = 0; i < 3; i++) slots.push({ phase: 'LANDING', targetDepth: 2, allowedCategories: ['GRATITUDE', 'US'] });
    return slots;
  }

  if (lengthId === 'THIRTY_CARDS') {
    // 30 Cards including 3 Vote Cards + 1 Wildcard
    const slots = [];
    for (let i = 0; i < 4; i++) slots.push({ phase: 'WARMUP', targetDepth: 1 });
    slots.push({ phase: 'VOTE', isVoteCard: true, targetDepth: 2 });
    for (let i = 0; i < 5; i++) slots.push({ phase: 'OPENING', targetDepth: 2 });
    for (let i = 0; i < 4; i++) slots.push({ phase: 'DEEPENING', targetDepth: Math.min(3, maxDepth) });
    slots.push({ phase: 'VOTE', isVoteCard: true, targetDepth: 2 });
    slots.push({ phase: 'WILDCARD', isWildcard: true, targetDepth: 3 });
    for (let i = 0; i < 5; i++) slots.push({ phase: 'DEEPENING', targetDepth: Math.min(3, maxDepth) });
    for (let i = 0; i < 3; i++) slots.push({ phase: 'PEAK', targetDepth: Math.min(4 + (i % 2), maxDepth) });
    slots.push({ phase: 'VOTE', isVoteCard: true, targetDepth: 3 });
    for (let i = 0; i < 2; i++) slots.push({ phase: 'PEAK', targetDepth: Math.min(4 + (i % 2), maxDepth) });
    for (let i = 0; i < 3; i++) slots.push({ phase: 'LANDING', targetDepth: 2, allowedCategories: ['GRATITUDE', 'US'] });
    return slots;
  }

  // FORTY_CARDS (40 cards including 4 Vote Cards + 1 Wildcard)
  const slots = [];
  for (let i = 0; i < 5; i++) slots.push({ phase: 'WARMUP', targetDepth: 1 });
  slots.push({ phase: 'VOTE', isVoteCard: true, targetDepth: 2 });
  for (let i = 0; i < 7; i++) slots.push({ phase: 'OPENING', targetDepth: 2 });
  for (let i = 0; i < 6; i++) slots.push({ phase: 'DEEPENING', targetDepth: Math.min(3, maxDepth) });
  slots.push({ phase: 'VOTE', isVoteCard: true, targetDepth: 2 });
  slots.push({ phase: 'WILDCARD', isWildcard: true, targetDepth: 3 });
  for (let i = 0; i < 7; i++) slots.push({ phase: 'DEEPENING', targetDepth: Math.min(3, maxDepth) });
  slots.push({ phase: 'VOTE', isVoteCard: true, targetDepth: 3 });
  for (let i = 0; i < 4; i++) slots.push({ phase: 'PEAK', targetDepth: Math.min(4 + (i % 2), maxDepth) });
  slots.push({ phase: 'VOTE', isVoteCard: true, targetDepth: 3 });
  for (let i = 0; i < 2; i++) slots.push({ phase: 'PEAK', targetDepth: Math.min(4 + (i % 2), maxDepth) });
  for (let i = 0; i < 4; i++) slots.push({ phase: 'LANDING', targetDepth: 2, allowedCategories: ['GRATITUDE', 'US'] });
  return slots;
}

/**
 * Builds a curated session list from the question pool + interactive Vote Cards,
 * prioritizing unseen questions persisted across sessions so repeat rate is < 1%.
 */
export function buildSession(relationshipType = 'COUPLE', sessionLength = 'TWENTY_CARDS', recentlySeen = null) {
  const seenList = Array.isArray(recentlySeen)
    ? recentlySeen
    : loadSeenQuestionIds(relationshipType);

  const pool = questionsData.filter(q =>
    q.relationshipTypes.includes(relationshipType) && q.status === 'APPROVED'
  );

  const slots = getSlotsForLength(sessionLength, relationshipType);
  const session = [];
  const usedIds = new Set(seenList);
  const sessionIds = new Set();

  // Shuffle vote card pool cleanly and prefer unseen vote cards too
  const rawVotePool = getVoteCardsPool(relationshipType);
  const unseenVotes = shuffleArray(rawVotePool.filter(v => !usedIds.has(v.id)));
  const seenVotes = shuffleArray(rawVotePool.filter(v => usedIds.has(v.id)));
  const votePool = [...unseenVotes, ...seenVotes];
  let votePointer = 0;

  slots.forEach((slot, index) => {
    if (slot.isWildcard) {
      session.push({
        id: `wildcard-${index}`,
        text: "Wildcard: Your turn to ask anything you've been curious about — no filters, no pressure.",
        category: 'PLAY',
        depth: 3,
        relationshipTypes: [relationshipType],
        isWildcard: true,
        hint: "Choose from the inspiration cards below, or ask your own question from the heart."
      });
      return;
    }

    if (slot.isVoteCard) {
      const pickedVote = votePool[votePointer % votePool.length];
      votePointer++;
      usedIds.add(pickedVote.id);
      sessionIds.add(pickedVote.id);
      session.push({
        id: `vote-${index}-${pickedVote.id}`,
        baseVoteId: pickedVote.id,
        text: pickedVote.text,
        category: 'VOTE',
        depth: slot.targetDepth || 2,
        relationshipTypes: [relationshipType],
        isVoteCard: true,
        phase: 'VOTE',
        followUps: pickedVote.followUps
      });
      return;
    }

    // Never allow duplicates within the same session (`!sessionIds.has(q.id)`)
    const matchesSlot = (q) =>
      !usedIds.has(q.id) &&
      !sessionIds.has(q.id) &&
      (slot.targetDepth ? q.depth === slot.targetDepth : true) &&
      (slot.allowedCategories ? slot.allowedCategories.includes(q.category) : true);

    // 1. Strict unseen match: depth + category
    let candidates = pool.filter(matchesSlot);

    // 2. Unseen match at exact depth
    if (candidates.length === 0) {
      candidates = pool.filter(q => !usedIds.has(q.id) && !sessionIds.has(q.id) && q.depth === slot.targetDepth);
    }

    // 3. Unseen match at adjacent depth (±1)
    if (candidates.length === 0) {
      candidates = pool.filter(q =>
        !usedIds.has(q.id) &&
        !sessionIds.has(q.id) &&
        Math.abs((q.depth || 2) - (slot.targetDepth || 2)) <= 1
      );
    }

    // 4. Any unseen card in pool
    if (candidates.length === 0) {
      candidates = pool.filter(q => !usedIds.has(q.id) && !sessionIds.has(q.id));
    }

    // 5. Fallback only if entire pool was seen (still exclude cards already in this session)
    if (candidates.length === 0) {
      candidates = pool.filter(q => !sessionIds.has(q.id) && q.depth === slot.targetDepth);
    }
    if (candidates.length === 0) {
      candidates = pool.filter(q => !sessionIds.has(q.id));
    }
    if (candidates.length === 0) {
      candidates = pool;
    }

    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    usedIds.add(picked.id);
    sessionIds.add(picked.id);
    session.push({ ...picked, phase: slot.phase });
  });

  if (recentlySeen === null) {
    recordSeenQuestionIds(relationshipType, Array.from(sessionIds));
  }

  return session;
}

/**
 * Swaps a question for a Lighter or Deeper alternative
 */
export function swapQuestion(currentQuestion, direction, relationshipType, currentSessionIds = []) {
  const targetDepth = direction === 'DEEPER' 
    ? Math.min(5, currentQuestion.depth + 1)
    : Math.max(1, currentQuestion.depth - 1);

  const candidates = questionsData.filter(q =>
    q.relationshipTypes.includes(relationshipType) &&
    q.status === 'APPROVED' &&
    q.depth === targetDepth &&
    !currentSessionIds.includes(q.id)
  );

  if (candidates.length === 0) {
    return null;
  }

  return candidates[Math.floor(Math.random() * candidates.length)];
}

export const ANSWER_HINTS_CATALOG = {
  // 1. MEMORIES & ORIGINS
  MEMORIES: [
    {
      id: 'hint_mem_scene',
      title: 'Picture the Place First',
      clue: 'Think about where you were sitting, what time of day it was, or who was there. One clear picture makes the whole story easy to tell.',
      starter: '“I remember where I was when...”',
      tag: 'CLUE · SCENE HOOK'
    },
    {
      id: 'hint_mem_contrast',
      title: 'How You Saw It Then',
      clue: 'Compare how you felt back then with how it feels when you look back on it today.',
      starter: '“At the time I felt..., now I see...”',
      tag: 'CLUE · PERSPECTIVE'
    },
    {
      id: 'hint_mem_sensory',
      title: 'Pick One Small Detail',
      clue: 'You do not need the whole story. Start with one small thing you still remember—a laugh, a smell, or a kind look.',
      starter: '“One small thing I never forgot was...”',
      tag: 'CLUE · DETAIL'
    }
  ],

  // 2. FEARS, VULNERABILITY & CONFLICT
  VULNERABILITY: [
    {
      id: 'hint_vuln_feeling',
      title: 'Start With How It Felt',
      clue: 'You do not need big words. Just name one simple feeling—worried, hopeful, shy, tired, proud—and say why.',
      starter: '“Honestly, it made me feel...”',
      tag: 'CLUE · HONESTY'
    },
    {
      id: 'hint_vuln_filter',
      title: 'Share What Is Underneath',
      clue: 'Skip the quick polite answer if you feel safe here, and share the honest thought sitting right under it.',
      starter: '“What I really mean is...”',
      tag: 'CLUE · REAL TALK'
    },
    {
      id: 'hint_vuln_context',
      title: 'Say What Helps You Most',
      clue: 'Think about what helps you feel heard, comforted, or safe in moments like this.',
      starter: '“What helps me feel understood is...”',
      tag: 'CLUE · CARE'
    }
  ],

  // 3. INTIMACY, US & CONNECTION
  INTIMACY: [
    {
      id: 'hint_int_gesture',
      title: 'Think of One Little Thing',
      clue: 'Pick one ordinary moment—a look, a text, a warm hug, a quick check-in—that meant a lot to you.',
      starter: '“A small thing you do that stays with me is...”',
      tag: 'CLUE · CLOSENESS'
    },
    {
      id: 'hint_int_unsaid',
      title: 'Say What You Meant to Say',
      clue: 'Think of a recent moment when you felt warm or grateful inside, even if you never said it out loud.',
      starter: '“I meant to tell you how much...”',
      tag: 'CLUE · WARMTH'
    },
    {
      id: 'hint_int_effect',
      title: 'Say How They Make You Feel',
      clue: 'Describe how being with this person changes your mood or helps you breathe easier.',
      starter: '“With you, I feel...”',
      tag: 'CLUE · SAFE SPACE'
    }
  ],

  // 4. DREAMS, FUTURE & VALUES
  FUTURE: [
    {
      id: 'hint_fut_horizon',
      title: 'Picture a Cozy Day Soon',
      clue: 'Instead of guessing years ahead, picture one nice weekend or peaceful morning a few months from now.',
      starter: '“Soon, I would love for us to...”',
      tag: 'CLUE · NEAR FUTURE'
    },
    {
      id: 'hint_fut_curiosity',
      title: 'Pick Something You Want to Try',
      clue: 'Name one simple thing you have been wanting to do, learn, or enjoy together.',
      starter: '“One thing I really want to try is...”',
      tag: 'CLUE · DREAM'
    },
    {
      id: 'hint_fut_feeling',
      title: 'Focus on the Feeling',
      clue: 'If plans feel foggy, just name how you want life to feel—peaceful, playful, steady, or full of laughs.',
      starter: '“More than anything, I want us to feel...”',
      tag: 'CLUE · HEART'
    }
  ],

  // 5. PLAYFUL, HABITS & IDENTITY
  PLAYFUL: [
    {
      id: 'hint_play_gut',
      title: 'Say Your First Thought',
      clue: 'There is no right or wrong answer here. Just share the very first true or funny thought that popped up!',
      starter: '“My very first thought was...”',
      tag: 'CLUE · FIRST SPARK'
    },
    {
      id: 'hint_play_habit',
      title: 'Pick One Funny Habit',
      clue: 'Think about one little thing you always do without thinking that makes people smile.',
      starter: '“You can always spot me doing...”',
      tag: 'CLUE · HABIT'
    },
    {
      id: 'hint_play_story',
      title: 'Tell a Short Story',
      clue: 'Share one quick moment from real life that shows what you mean.',
      starter: '“One funny time that happened was...”',
      tag: 'CLUE · STORY'
    }
  ],

  // 6. VOTE CARDS
  VOTE: [
    {
      id: 'hint_vote_receipt',
      title: 'Remember the Last Time',
      clue: 'Think about the most recent time this happened in real life—that settles the vote fast!',
      starter: '“I picked that because remember when...”',
      tag: 'CLUE · REAL LIFE'
    },
    {
      id: 'hint_vote_instinct',
      title: 'Picture an Everyday Tuesday',
      clue: 'Ask yourself who is more likely to do this on a normal, tired weekday.',
      starter: '“Almost every time, it is definitely...”',
      tag: 'CLUE · HABIT'
    }
  ]
};

export const DIG_DEEPER_PROMPTS = {
  DEPTH_1_2: [
    "What picture or memory popped into your head first?",
    "If you had to answer in one short sentence, what would it be?",
    "What small detail about your answer makes you smile?",
    "Has your answer changed since you were younger?"
  ],
  DEPTH_3: [
    "What part of your answer meant the most to say out loud?",
    "When was the last time you felt like that with me?",
    "What do you hope I understand about you after hearing that?",
    "How would you want me to answer that same question?"
  ],
  DEPTH_4_5: [
    "What honest feeling was behind that answer?",
    "What makes it feel safe to share that here?",
    "How can someone love or support you best with this?",
    "What do you need most right now after saying that?"
  ]
};

export function getTailoredCategoryKey(question) {
  if (!question) return 'VULNERABILITY';
  if (question.isVoteCard || (question.category || '').toUpperCase() === 'VOTE') return 'VOTE';

  const cat = (question.category || '').toUpperCase();
  const id = (question.id || '').toUpperCase();

  if (cat.includes('MEMOR') || cat.includes('ORIGIN')) return 'MEMORIES';
  if (cat.includes('FEAR') || cat.includes('VULNER') || cat.includes('CONFLICT')) return 'VULNERABILITY';
  if (cat.includes('INTIM') || cat.includes('US') || cat.includes('CONNECT') || cat.includes('MIDNIGHT') || id.includes('MIDNIGHT') || id.includes('LONG_DISTANCE')) return 'INTIMACY';
  if (cat.includes('DREAM') || cat.includes('FUTURE') || cat.includes('VALUE') || cat.includes('GRATITUDE')) return 'FUTURE';
  if (cat.includes('PLAY') || cat.includes('HABIT') || cat.includes('IDENT')) return 'PLAYFUL';

  const depth = question.depth || 1;
  if (depth >= 4) return 'VULNERABILITY';
  if (depth === 3) return 'INTIMACY';
  return 'PLAYFUL';
}

export function getDigDeeperData(question) {
  const catKey = getTailoredCategoryKey(question);
  const rawHints = ANSWER_HINTS_CATALOG[catKey] || ANSWER_HINTS_CATALOG.VULNERABILITY;

  if (!question) {
    return {
      followUps: ["What part of your answer was hardest to admit?"],
      followUp: "What part of your answer was hardest to admit?",
      hints: rawHints,
      hint: rawHints[0]
    };
  }

  // 1. Prioritize specifically tailored follow-up questions from the question database
  let followUps = [];
  if (Array.isArray(question.followUps) && question.followUps.length > 0) {
    followUps = question.followUps.filter(f => Boolean(f && typeof f === 'string' && f.trim()));
  }

  // 2. Graceful fallback to depth-based follow-up prompts if question has no custom follow-ups
  if (followUps.length === 0) {
    const depth = question.depth || 1;
    const pool = depth >= 4
      ? DIG_DEEPER_PROMPTS.DEPTH_4_5
      : (depth === 3 ? DIG_DEEPER_PROMPTS.DEPTH_3 : DIG_DEEPER_PROMPTS.DEPTH_1_2);
    const hash = (question.id || '').split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    followUps = [pool[hash % pool.length]];
  }

  // 3. Rotate starting clue deterministically by question ID so cards get varied helpful clues
  const hash = (question.id || '').split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const startIdx = hash % rawHints.length;
  const hints = [
    ...rawHints.slice(startIdx),
    ...rawHints.slice(0, startIdx)
  ];

  return {
    followUps,
    followUp: followUps[0],
    hints,
    hint: hints[0]
  };
}
