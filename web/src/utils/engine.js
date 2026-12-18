import questionsData from '../data/questions.json';

export const RELATIONSHIP_TYPES = {
  COUPLE: {
    id: 'COUPLE',
    label: 'Partner',
    color: '#DE4D6A',
    description: 'Vulnerability, shared dreams, quiet appreciations, and deep intimacy.',
    maxDepth: 5
  },
  FRIEND: {
    id: 'FRIEND',
    label: 'Friend',
    color: '#C6882C',
    description: 'Adventures, unspoken support, hilarious memories, and honest check-ins.',
    maxDepth: 5
  },
  JUST_MET: {
    id: 'JUST_MET',
    label: 'Someone New',
    color: '#387B6A',
    description: 'Curiosity, perspectives, storytelling, and thoughtful first impressions.',
    maxDepth: 3
  }
};

export const SESSION_LENGTHS = {
  TEN_CARDS: {
    id: 'TEN_CARDS',
    tabLabel: '10 Cards',
    badge: '10 Cards',
    title: 'Spark Check-in',
    count: 10,
    description: '10 cards moving gently from warmth into meaningful conversation.'
  },
  TWENTY_CARDS: {
    id: 'TWENTY_CARDS',
    tabLabel: '20 Cards',
    badge: '20 Cards',
    title: 'Deep Connection',
    count: 20,
    description: '20 cards with an interactive wildcard prompt exploring intimacy and trust.'
  },
  THIRTY_CARDS: {
    id: 'THIRTY_CARDS',
    tabLabel: '30 Cards',
    badge: '30 Cards',
    title: 'Vulnerability Journey',
    count: 30,
    description: '30 cards unlocking unspoken thoughts, fond memories, and future dreams.'
  },
  FORTY_CARDS: {
    id: 'FORTY_CARDS',
    tabLabel: '40 Cards',
    badge: '40 Cards',
    title: 'The Full Deck',
    count: 40,
    description: '40 cards for an unhurried, unforgettable late-night deep dive.'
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
    { id: 'vote_c1', text: 'Who fell first—or got nervous faster—when we first started talking?', followUps: ['What tiny clue gave you away back then?'] },
    { id: 'vote_c2', text: 'Who is more likely to pull the other in for an unplanned kiss in the kitchen?', followUps: ['Describe the last time this happened!'] },
    { id: 'vote_c3', text: 'Who takes longer to apologize first after a silly disagreement?', followUps: ['What softens your pride the fastest?'] },
    { id: 'vote_c4', text: 'Who gets flustered faster during 15 seconds of silent eye contact?', followUps: ['Test it right now—who breaks first?'] },
    { id: 'vote_c5', text: 'Who secretly replays old photos, screenshots, or voice notes when missing the other?', followUps: ['Which photo or note gets opened the most?'] },
    { id: 'vote_c6', text: 'Who gets noticeably hangry first if dinner is running 45 minutes late?', followUps: ['Name their emergency snack order!'] },
    { id: 'vote_c7', text: 'Who is more likely to start a 1:00 AM deep talk right when both were about to fall asleep?', followUps: ['What kind of thoughts hit at 1:00 AM?'] },
    { id: 'vote_c8', text: 'Who brings more playful teasing or flirtatious energy on an ordinary weekday?', followUps: ['Share your favorite move they pull!'] },
    { id: 'vote_c9', text: 'Who overthinks text tone more when the other replies with just "okay"?', followUps: ['How can we decode each other’s short texts better?'] },
    { id: 'vote_c10', text: 'Who is better at planning surprise dates or thoughtful little gestures?', followUps: ['What gesture still lives rent-free in your head?'] },
    { id: 'vote_c11', text: 'Who would break first during a strict hands-off cuddle challenge?', followUps: ['How many minutes would you realistically last?'] },
    { id: 'vote_c12', text: 'Who knows the other’s coffee order, stress tells, and comfort movie better?', followUps: ['Prove it—name all three for your partner right now!'] },
    { id: 'vote_c13', text: 'Who hogs more of the blanket—or steals the cozy spot—in the middle of the night?', followUps: ['Does the accused plead guilty or framed?'] },
    { id: 'vote_c14', text: 'Who is more likely to cry happy tears at a random pet video or thoughtful card?', followUps: ['What got you unexpectedly emotional recently?'] },
    { id: 'vote_c15', text: 'Who takes longer picking a restaurant or deciding what to watch tonight?', followUps: ['What is our undefeated fallback pick?'] },
    { id: 'vote_c16', text: 'Who gets more protective—or secretly territorial—when the other looks dressed up?', followUps: ['Tell them what outfit makes that happen instantly.'] },
    { id: 'vote_c17', text: 'Who is more likely to remember tiny dates, inside jokes, and exact first-time details?', followUps: ['Test it—name one tiny detail from early on!'] },
    { id: 'vote_c18', text: 'Who would survive longer if we got lost in a foreign city with 5% phone battery?', followUps: ['What would your exact first move be?'] }
  ],
  FRIEND: [
    { id: 'vote_f1', text: 'Who is more likely to turn a quick "one coffee" hangout into a 4-hour therapy session?', followUps: ['Who usually checks the clock first?'] },
    { id: 'vote_f2', text: 'Who sends the longest chaotic voice notes or 12 consecutive text messages?', followUps: ['What was the wildest topic recently?'] },
    { id: 'vote_f3', text: 'Who is more likely to talk us into a spontaneous last-minute trip?', followUps: ['Where would you drag us if we left Friday?'] },
    { id: 'vote_f4', text: 'Who keeps a calmer poker face during an absurd real-life moment?', followUps: ['Recall a time one of you cracked immediately!'] },
    { id: 'vote_f5', text: 'Who is better at noticing when the other is secretly having an off week?', followUps: ['What tiny signal usually gives it away?'] },
    { id: 'vote_f6', text: 'Who is more likely to adopt a stray pet—or start a brand new obsession—before next month?', followUps: ['What would the new obsession be?'] },
    { id: 'vote_f7', text: 'Who is worse at replying cleanly to a text in under three hours?', followUps: ['What is your honest excuse every time?'] },
    { id: 'vote_f8', text: 'Who would accidentally spill a surprise party secret first by smiling too suspiciously?', followUps: ['Has one of you already blown a surprise before?'] },
    { id: 'vote_f9', text: 'Who gives the better hype speech right before a terrifying job interview or first date?', followUps: ['Give them a 5-second hype line right now!'] },
    { id: 'vote_f10', text: 'Who is more likely to befriend an entire table of strangers by the end of the night?', followUps: ['What is your go-to opener?'] },
    { id: 'vote_f11', text: 'Who owns more unhinged screenshots in their camera roll "just in case"?', followUps: ['Confess the funniest category in your vault!'] },
    { id: 'vote_f12', text: 'Who is more likely to move to another country on a whim and send postcards six months later?', followUps: ['Which city would they land in?'] }
  ],
  JUST_MET: [
    { id: 'vote_j1', text: 'Who is more likely to strike up a conversation with a stranger on a flight?', followUps: ['What’s the most memorable stranger chat you’ve had?'] },
    { id: 'vote_j2', text: 'Who is more likely to stay up until 3 AM chasing a random Wikipedia rabbit hole?', followUps: ['What was your latest rabbit hole?'] },
    { id: 'vote_j3', text: 'Who makes a bolder first move or asks the more daring question?', followUps: ['What earns instant intrigue from you?'] },
    { id: 'vote_j4', text: 'Who is more likely to over-order food "just so we can try everything"?', followUps: ['What is your non-negotiable table order?'] },
    { id: 'vote_j5', text: 'Who secretly notices small details about people—shoes, tone, or habits—first?', followUps: ['What detail do you always clock right away?'] },
    { id: 'vote_j6', text: 'Who is more likely to pretend they read a famous book when they only watched the video essay?', followUps: ['Confess one title right now!'] },
    { id: 'vote_j7', text: 'Who would get distracted petting a dog in the middle of a serious sentence?', followUps: ['Are you a dog person, cat person, or chaos person?'] },
    { id: 'vote_j8', text: 'Who is more likely to have a surprisingly niche playlist for every specific mood?', followUps: ['Name the strangest playlist title you have!'] },
    { id: 'vote_j9', text: 'Who keeps cooler under pressure during an unexpected travel delay?', followUps: ['What is your airport/roadtrip survival ritual?'] },
    { id: 'vote_j10', text: 'Who is more likely to get hooked on an obscure documentary at midnight?', followUps: ['What topic pulls you in every single time?'] }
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
    "What is a small thing I do that always makes you feel loved?",
    "What's a dream for our future that you haven't dared to say out loud?",
    "What's something you notice about me that I don't see in myself?",
    "When did you feel most connected to me in the last month?",
    "If we could pause time for one full weekend with no phones, what would we do?",
    "What's a quirk of mine you secretly find charming?",
    "What is one question you have been wanting to ask me today?",
    "What is something I wore recently that you secretly couldn't take your eyes off of?",
    "If we could write our own private vow to each other right now, what would it say?",
    "What is a fear you have about us that you want to put to rest right now?",
    "What is your favorite sound that I make—laugh, sigh, hum, or voice in the morning?",
    "If you could whisper one reminder into my ear every morning, what would it be?",
    "What is a fantasy or adventure you want us to live out before this year ends?",
    "What is something I did that made you fall in love with me all over again?",
    "If our love had a secret hand sign or code word, what would it be?",
    "What is an insecurity of yours that you wish I could kiss away forever?",
    "What is a quiet moment of ours that felt like a movie scene?",
    "What is one thing you promise to always cherish about our connection?"
  ],
  FRIEND: [
    "What's a memory of us that always makes you laugh when you think about it?",
    "What's something you're dealing with right now that you haven't told many people?",
    "What's a quality in our friendship that you value most?",
    "What is a belief you've completely changed your mind about recently?",
    "If you could pick one adventure for us to do before the year ends, what is it?",
    "What's something you admire about how I handle life?",
    "What is one question you have been hesitant to ask me?",
    "What is a time I made you feel genuinely proud to be my friend?",
    "If we were dropped into a zombie apocalypse right now, what are our respective survival roles?",
    "What is an honest critique of mine that you appreciated hearing?",
    "What's a talent or side of you that nobody at your workplace or school knows about?",
    "What is the most chaotic thing we have ever witnessed together?",
    "What is an album or artist that you associate with our best memories?",
    "If you had to describe our friendship to an alien using only food metaphors, what are we?",
    "What is a goal of yours for the next six months where you want me to hold you accountable?",
    "What is a piece of advice you need right now that you haven't asked for?",
    "What is something you wish we did together more often?",
    "If you could gift me one superpower for tomorrow, what would you give me and why?"
  ],
  JUST_MET: [
    "What's a passion of yours that most people don't find out about right away?",
    "What's the best piece of unexpected advice someone ever gave you?",
    "What is something you're looking forward to this season?",
    "What's a topic you could talk about for hours without getting tired?",
    "What's a habit or routine that brings you peace every day?",
    "What's something that instantly earns your respect in a person?",
    "What is an unpopular opinion you hold that you will defend to the death?",
    "If you had to move to another country tomorrow for one year, where are you landing?",
    "What is the most interesting documentary or podcast you consumed recently?",
    "What is something you bought for under $50 that dramatically improved your quality of life?",
    "What is a weird coincidence that happened to you that you still can't explain?",
    "What was your dream job when you were seven years old, and what was your backup plan?",
    "What is something about your hometown or culture that outsiders always misunderstand?",
    "If your personality was a weather forecast right now, what's the report?",
    "What is a book, film, or album that you consider a 10/10 masterpiece?",
    "What's an adventure or challenge you took on that completely pushed you outside your comfort zone?",
    "What is a rule you live by that helps you keep drama out of your life?",
    "What is the best meal you've ever eaten in your entire life?"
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

export const TAILORED_CHALLENGES_CATALOG = {
  // 1. MEMORIES & ORIGINS
  MEMORIES: {
    offline: [
      {
        id: 'mem_off_palm',
        title: 'The Palm Drawing',
        instruction: 'Draw a single tiny outline or symbol on your partner’s palm with your fingertip representing this memory. Have them guess before you answer.',
        hasTimer: false,
        tag: 'OFFLINE · PALM TOUCH'
      },
      {
        id: 'mem_off_sync',
        title: 'Silent Nostalgia Grounding',
        instruction: 'Sit close, shoulder-to-shoulder. Close your eyes together for 10 seconds to picture that exact time and place before answering.',
        hasTimer: true,
        timerSeconds: 10,
        timerLabel: 'Grounding Timer',
        tag: 'OFFLINE · SYNCHRONY'
      },
      {
        id: 'mem_off_sensory',
        title: 'Sensory Detail First',
        instruction: 'Describe one physical sensory texture from this memory (a smell, temperature, or ambient sound) before naming what actually happened.',
        hasTimer: false,
        tag: 'OFFLINE · SENSORY'
      }
    ],
    openSpace: [
      {
        id: 'mem_os_artifact',
        title: 'Room Artifact Show & Tell',
        instruction: 'Pick up an object, book, or photo around you in your room right now that connects to this memory and show it to the camera before speaking.',
        hasTimer: false,
        tag: 'OPEN SPACE · ARTIFACT'
      },
      {
        id: 'mem_os_scenery',
        title: 'Lighting of the Moment',
        instruction: 'Describe the exact sky, room lighting, or background sounds of that moment as if describing a still film photograph across the call.',
        hasTimer: false,
        tag: 'OPEN SPACE · VIVID VISUAL'
      },
      {
        id: 'mem_os_audio',
        title: 'Voice Postcard Tone',
        instruction: 'Close your eyes for 10 seconds, hold your mic close, and describe the memory in low detail as if sending a late-night voice note.',
        hasTimer: true,
        timerSeconds: 10,
        timerLabel: 'Audio Pause',
        tag: 'OPEN SPACE · VOICE POSTCARD'
      }
    ]
  },

  // 2. FEARS, VULNERABILITY & CONFLICT
  VULNERABILITY: {
    offline: [
      {
        id: 'vuln_off_hands',
        title: 'The Handhold Anchor',
        instruction: 'Hold both of your partner’s hands firmly. Keep holding without letting go until your answer is completely spoken.',
        hasTimer: false,
        tag: 'OFFLINE · PHYSICAL ANCHOR'
      },
      {
        id: 'vuln_off_gaze',
        title: 'The 15-Second Silent Gaze',
        instruction: 'Look directly into each other’s eyes for 15 seconds without laughing or speaking before giving your answer.',
        hasTimer: true,
        timerSeconds: 15,
        timerLabel: 'Gaze Timer',
        tag: 'OFFLINE · EYE CONTACT'
      },
      {
        id: 'vuln_off_raw',
        title: 'Unpolished Confession',
        instruction: 'Speak the sentence you were tempted to sugarcoat or protect. No deflecting humor—just the raw truth.',
        hasTimer: false,
        tag: 'OFFLINE · UNEDITED'
      }
    ],
    openSpace: [
      {
        id: 'vuln_os_lens',
        title: 'Camera Lens Lock',
        instruction: 'Look directly into your camera lens—not at the screen—for 15 seconds so your partner feels your unbroken gaze across distance.',
        hasTimer: true,
        timerSeconds: 15,
        timerLabel: 'Camera Gaze Timer',
        tag: 'OPEN SPACE · CAMERA LOCK'
      },
      {
        id: 'vuln_os_uninterrupted',
        title: 'Uninterrupted Story',
        instruction: 'Answer this fully for 45 seconds without your partner interrupting or qualifying. Just hold active, attentive space.',
        hasTimer: true,
        timerSeconds: 45,
        timerLabel: 'Uninterrupted Space',
        tag: 'OPEN SPACE · ACTIVE LISTENING'
      },
      {
        id: 'vuln_os_no_laugh',
        title: 'No Defensive Deflection',
        instruction: 'Deliver your answer without laughing, smiling, or qualifying it. Let the genuine weight of your words stand on screen.',
        hasTimer: false,
        tag: 'OPEN SPACE · RAW WEIGHT'
      }
    ]
  },

  // 3. INTIMACY, US, CONNECTION & MIDNIGHT
  INTIMACY: {
    offline: [
      {
        id: 'int_off_whisper',
        title: 'The Quiet Whisper',
        instruction: 'Lean in within inches and whisper your answer softly into your partner’s ear so nobody else could ever hear it.',
        hasTimer: false,
        tag: 'OFFLINE · WHISPER'
      },
      {
        id: 'int_off_heartbeat',
        title: 'Heartbeat Sync',
        instruction: 'Place one palm over your partner’s chest to feel their heartbeat for 12 seconds before you reveal your answer.',
        hasTimer: true,
        timerSeconds: 12,
        timerLabel: 'Heartbeat Timer',
        tag: 'OFFLINE · HEARTBEAT'
      },
      {
        id: 'int_off_three_words',
        title: 'The Three-Word Constraint',
        instruction: 'Answer this question using exactly three words. Your partner must repeat them back to you before you explain.',
        hasTimer: false,
        tag: 'OFFLINE · BREVITY'
      }
    ],
    openSpace: [
      {
        id: 'int_os_screen_touch',
        title: 'Synchronous Screen Touch',
        instruction: 'Both place your finger against the camera lens or your partner’s image on screen at the exact same moment for 10 seconds.',
        hasTimer: true,
        timerSeconds: 10,
        timerLabel: 'Touch Timer',
        tag: 'OPEN SPACE · SCREEN TOUCH'
      },
      {
        id: 'int_os_mic_intimacy',
        title: 'Midnight Mic Tone',
        instruction: 'Lower your room lights or pull your microphone close like a late-night phone confession. Speak in your lowest, gentlest tone.',
        hasTimer: false,
        tag: 'OPEN SPACE · MIDNIGHT MIC'
      },
      {
        id: 'int_os_predict',
        title: 'Partner Prediction',
        instruction: 'Before answering, tell your partner on camera what you predict they secretly hope you will say.',
        hasTimer: false,
        tag: 'OPEN SPACE · PREDICTION'
      }
    ]
  },

  // 4. DREAMS, FUTURE & VALUES
  FUTURE: {
    offline: [
      {
        id: 'fut_off_horizon',
        title: 'Side-by-Side Horizon',
        instruction: 'Turn slightly and look out a window or across the room together side-by-side as you visualize your answer aloud.',
        hasTimer: false,
        tag: 'OFFLINE · HORIZON'
      },
      {
        id: 'fut_off_handclasp',
        title: 'Grounding Handclasp',
        instruction: 'Lock hands in a firm clasp for 8 seconds to ground your shared vision before you start speaking.',
        hasTimer: true,
        timerSeconds: 8,
        timerLabel: 'Grounding Timer',
        tag: 'OFFLINE · CLASP'
      },
      {
        id: 'fut_off_frame',
        title: 'One Year From Tonight',
        instruction: 'Begin your answer with the exact words: "One year from tonight, I want us to..."',
        hasTimer: false,
        tag: 'OFFLINE · INTENTION'
      }
    ],
    openSpace: [
      {
        id: 'fut_os_toast',
        title: 'Silent Screen Toast',
        instruction: 'Raise whatever drink or cup you have at your desk and make an 8-second silent toast to each other across the screen.',
        hasTimer: true,
        timerSeconds: 8,
        timerLabel: 'Toast Timer',
        tag: 'OPEN SPACE · VIRTUAL TOAST'
      },
      {
        id: 'fut_os_visualize',
        title: 'Away-From-Screen Pause',
        instruction: 'Look away from the screen for 10 seconds and imagine standing in the same room. Return to the camera and speak.',
        hasTimer: true,
        timerSeconds: 10,
        timerLabel: 'Presence Timer',
        tag: 'OPEN SPACE · VISUALIZE'
      },
      {
        id: 'fut_os_promise',
        title: 'Commitment Framing',
        instruction: 'Frame your answer not as a distant wish, but as an active promise: "Here is what I am building for us..."',
        hasTimer: false,
        tag: 'OPEN SPACE · COMMITMENT'
      }
    ]
  },

  // 5. PLAYFUL, PLAY, HABITS & IDENTITY (Light / Icebreaker)
  PLAYFUL: {
    offline: [
      {
        id: 'play_off_poker',
        title: 'Poker Face Challenge',
        instruction: 'Answer without cracking a single smile or laugh. If you smile before finishing, your partner gets to ask an extra question!',
        hasTimer: false,
        tag: 'OFFLINE · POKER FACE'
      },
      {
        id: 'play_off_speed',
        title: 'Rapid Fire 5 Seconds',
        instruction: 'You have exactly 5 seconds to shout your first instinctive answer. No thinking allowed!',
        hasTimer: true,
        timerSeconds: 5,
        timerLabel: 'Countdown',
        tag: 'OFFLINE · SPEED RUN'
      },
      {
        id: 'play_off_mimic',
        title: 'Partner Impression',
        instruction: 'Answer this question while playfully mimicking your partner’s favorite catchphrase or signature tone.',
        hasTimer: false,
        tag: 'OFFLINE · PLAYFUL MIMIC'
      }
    ],
    openSpace: [
      {
        id: 'play_os_stare',
        title: 'Screen Staredown Challenge',
        instruction: 'Keep a completely straight face on camera while answering. Whoever blinks or grins first loses the round!',
        hasTimer: false,
        tag: 'OPEN SPACE · SCREEN STARE'
      },
      {
        id: 'play_os_chat_tease',
        title: 'Type Before Talk',
        instruction: 'Before speaking, type the first letter of your answer in the chat or notes and have your partner guess the word on camera.',
        hasTimer: false,
        tag: 'OPEN SPACE · CHAT TEASER'
      },
      {
        id: 'play_os_reveal',
        title: 'Camera Cover & Reveal',
        instruction: 'Hold your palm over your webcam, state your answer, then pull your hand away to show your true facial reaction.',
        hasTimer: false,
        tag: 'OPEN SPACE · CAMERA REVEAL'
      }
    ]
  }
};

export const DIG_DEEPER_CHALLENGES = TAILORED_CHALLENGES_CATALOG.VULNERABILITY.offline;

export const DIG_DEEPER_PROMPTS = {
  DEPTH_1_2: [
    "What memory or image immediately flashed in your mind when you heard this?",
    "If you had to answer in just one sentence without overthinking, what is it?",
    "What is a small detail about your answer that you rarely tell anyone?",
    "How has your answer to this question changed compared to who you were two years ago?"
  ],
  DEPTH_3: [
    "If you answered with 100% honesty, what part of your answer did you hesitate to say?",
    "When was the last time you felt that exact emotion with me?",
    "What do you hope I understand about you after hearing that answer?",
    "If you had to ask me the same question right now, what do you hope to hear from me?"
  ],
  DEPTH_4_5: [
    "What fear or vulnerability surfaced in your chest as you formed that answer?",
    "If tonight was our only chance to speak without fear of judgment, what else belongs in that answer?",
    "What part of your past taught you to feel or protect this part of yourself?",
    "What do you need from me right now after sharing that vulnerability?"
  ]
};

export function getTailoredCategoryKey(question) {
  if (!question) return 'VULNERABILITY';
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

export function getDigDeeperData(question, isSolo = false) {
  const catKey = getTailoredCategoryKey(question);
  const catalogEntry = TAILORED_CHALLENGES_CATALOG[catKey] || TAILORED_CHALLENGES_CATALOG.VULNERABILITY;
  const modeKey = isSolo ? 'offline' : 'openSpace';
  const rawChallenges = catalogEntry[modeKey] || TAILORED_CHALLENGES_CATALOG.VULNERABILITY[modeKey];

  if (!question) {
    return {
      followUps: ["What part of your answer was hardest to admit?"],
      followUp: "What part of your answer was hardest to admit?",
      challenges: rawChallenges,
      challenge: rawChallenges[0]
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

  // 3. Rotate starting challenge deterministically by question ID so every card gets its own unique starting challenge
  const hash = (question.id || '').split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const startIdx = hash % rawChallenges.length;
  const challenges = [
    ...rawChallenges.slice(startIdx),
    ...rawChallenges.slice(0, startIdx)
  ];

  return { 
    followUps, 
    followUp: followUps[0], 
    challenges,
    challenge: challenges[0] 
  };
}
