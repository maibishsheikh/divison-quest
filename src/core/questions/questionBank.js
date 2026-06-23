// src/core/questions/questionBank.js
// Procedural question generator — 100 questions, 10 types, 10 worlds
// Division Using Multiplication (DivisionQuest)
import { BADGES, TABLES } from '../../config/worlds.config.js';

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateDistractors(correct, min, max) {
  const opts = new Set([correct]);
  const offsets = [1, 2, 3, -1, -2, -3, 5, -5];
  const shuffled = shuffleArray(offsets);
  for (const off of shuffled) {
    if (opts.size >= 4) break;
    const candidate = correct + off;
    if (candidate >= min && candidate <= max) opts.add(candidate);
  }
  while (opts.size < 4) opts.add(randInt(min, Math.max(max, correct + 6)));
  return shuffleArray([...opts]);
}

// genFactFamily(diff) — the single source of truth for every division generator.
// Picks a divisor from TABLES and a quotient bounded by difficulty, then computes
// dividend = divisor × quotient. A dividend is NEVER picked first and checked for
// divisibility — this guarantees every question in the bank divides exactly, with
// no remainder, for every one of the 100 questions, every play-through.
function genFactFamily(diff) {
  const divisor = TABLES[randInt(0, TABLES.length - 1)];
  let quotient;
  if (diff === 1) quotient = randInt(2, 5);
  else if (diff === 2) quotient = randInt(2, 10);
  else quotient = randInt(5, 10);
  return { divisor, quotient, dividend: divisor * quotient };
}

const englishNames = ['Emma', 'James', 'Oliver', 'Sophie', 'Lucas', 'Mia', 'Noah',
  'Ava', 'Ethan', 'Grace', 'Henry', 'Lily', 'Jack', 'Chloe', 'Ryan', 'Ella'];
const femaleNames = ['Emma', 'Sophie', 'Mia', 'Ava', 'Grace', 'Lily', 'Chloe', 'Ella'];
function pronoun(name) { return femaleNames.includes(name) ? 'she' : 'he'; }

const contexts = [
  { obj: 'apples',   container: 'baskets', emoji: '🍎' },
  { obj: 'eggs',      container: 'boxes',   emoji: '🥚' },
  { obj: 'marbles',   container: 'bags',    emoji: '🔵' },
  { obj: 'cupcakes',  container: 'trays',   emoji: '🧁' },
  { obj: 'pencils',   container: 'packs',   emoji: '✏️' },
  { obj: 'flowers',   container: 'vases',   emoji: '🌼' },
  { obj: 'cookies',   container: 'plates',  emoji: '🍪' },
  { obj: 'stickers',  container: 'sheets',  emoji: '⭐' },
  { obj: 'mangoes',   container: 'crates',  emoji: '🥭' },
  { obj: 'balloons',  container: 'bunches', emoji: '🎈' },
];
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function singular(word) { return word.endsWith('s') ? word.slice(0, -1) : word; }

// builds 3 plausible-but-wrong multiplication-fact strings around the true fact
function generateFactDistractors(divisor, quotient, dividend) {
  const facts = new Set([`${divisor} × ${quotient} = ${dividend}`]);
  const offsets = shuffleArray([1, -1, 2, -2, 3, -3]);
  for (const off of offsets) {
    if (facts.size >= 4) break;
    const fq = quotient + off;
    if (fq >= 1 && fq <= 10) facts.add(`${divisor} × ${fq} = ${divisor * fq}`);
  }
  for (let i = 0; i < offsets.length; i++) {
    if (facts.size >= 4) break;
    const fd = TABLES[randInt(0, TABLES.length - 1)];
    if (fd !== divisor) facts.add(`${fd} × ${quotient} = ${fd * quotient}`);
  }
  while (facts.size < 4) {
    const fq = randInt(1, 10);
    facts.add(`${divisor} × ${fq} = ${divisor * fq}`);
  }
  return shuffleArray([...facts]).slice(0, 4);
}

// Q1: Fact-family triangle — one of {divisor, quotient, dividend} is blanked
function genQ1(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const missingSlot = pick(['dividend', 'divisor', 'quotient']);
  const correctAnswer = { dividend, divisor, quotient }[missingSlot];
  const hints = {
    dividend: [`Multiply ${divisor} × ${quotient} to find the dividend.`, `${divisor} groups of ${quotient} make the dividend.`],
    divisor:  [`Think: ${quotient} × ? = ${dividend}.`, `Divide ${dividend} by ${quotient} to find the divisor.`],
    quotient: [`Think: ${divisor} × ? = ${dividend}.`, `Divide ${dividend} by ${divisor} to find the quotient.`],
  };
  return {
    id, type: 'factFamilyTriangle', world: 0, difficulty: diff,
    divisor, quotient, dividend, missingSlot,
    questionText: 'Look at the fact family triangle. What is the missing number?',
    visual: 'triangle',
    hint1: hints[missingSlot][0],
    hint2: hints[missingSlot][1],
    explanation: `${dividend} ÷ ${divisor} = ${quotient}, and ${divisor} × ${quotient} = ${dividend}.`,
    options: generateDistractors(correctAnswer, missingSlot === 'dividend' ? 0 : 1, missingSlot === 'dividend' ? 100 : 10),
    correctAnswer,
  };
}

// Q2: Multiplication sentence shown — flip it to one of the two division facts
function genQ2(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const byDivisor = Math.random() > 0.5;
  const missingSlot = byDivisor ? 'quotient' : 'divisor';
  const flipNumber = byDivisor ? divisor : quotient;
  const correctAnswer = byDivisor ? quotient : divisor;
  return {
    id, type: 'multToDivFlip', world: 0, difficulty: diff,
    divisor, quotient, dividend, missingSlot,
    questionText: `${divisor} × ${quotient} = ${dividend}, so ${dividend} ÷ ${flipNumber} = ___`,
    visual: 'sentence',
    hint1: `Use the same three numbers — just flip the multiplication fact around.`,
    hint2: `${dividend} ÷ ${flipNumber} = ?`,
    explanation: `${divisor} × ${quotient} = ${dividend}, so ${dividend} ÷ ${flipNumber} = ${correctAnswer}.`,
    options: generateDistractors(correctAnswer, 1, 10),
    correctAnswer,
  };
}

// Q3: Division sentence — ___ ÷ b = a style, missing slot chosen at random
function genQ3(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const missingSlot = pick(['dividend', 'divisor', 'quotient']);
  const correctAnswer = { dividend, divisor, quotient }[missingSlot];
  const sentence = {
    dividend: `___ ÷ ${divisor} = ${quotient}`,
    divisor: `${dividend} ÷ ___ = ${quotient}`,
    quotient: `${dividend} ÷ ${divisor} = ___`,
  }[missingSlot];
  return {
    id, type: 'divisionSentenceBlank', world: 0, difficulty: diff,
    divisor, quotient, dividend, missingSlot,
    questionText: sentence,
    visual: 'sentence',
    hint1: `Think of the related multiplication fact: ${divisor} × ${quotient} = ${dividend}.`,
    hint2: `Rearrange the fact family to find the missing number.`,
    explanation: `${dividend} ÷ ${divisor} = ${quotient}.`,
    options: generateDistractors(correctAnswer, missingSlot === 'dividend' ? 0 : 1, missingSlot === 'dividend' ? 100 : 10),
    correctAnswer,
  };
}

// Q4: Equal groups split (visual) — total + group count shown, find per-group amount
function genQ4(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const c = pick(contexts);
  return {
    id, type: 'equalGroupsSplit', world: 0, difficulty: diff,
    divisor, quotient, dividend, missingSlot: 'quotient',
    questionText: `${dividend} ${c.obj} are split into ${divisor} equal ${c.container}. How many ${c.obj} in each ${singular(c.container)}?`,
    visual: 'groups', itemEmoji: c.emoji,
    hint1: `Share the ${c.obj} equally among ${divisor} ${c.container}.`,
    hint2: `${dividend} ÷ ${divisor} = ?`,
    explanation: `${dividend} ÷ ${divisor} = ${quotient}. Each ${singular(c.container)} gets ${quotient} ${c.obj}.`,
    options: generateDistractors(quotient, 1, 10),
    correctAnswer: quotient,
  };
}

// Q5: Array division — rows × columns array, one dimension blanked, total given
function genQ5(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const missingSlot = Math.random() > 0.5 ? 'divisor' : 'quotient';
  const correctAnswer = missingSlot === 'divisor' ? divisor : quotient;
  const known = missingSlot === 'divisor' ? quotient : divisor;
  const dimWord = missingSlot === 'divisor' ? 'rows' : 'columns';
  return {
    id, type: 'arrayDivision', world: 0, difficulty: diff,
    divisor, quotient, dividend, missingSlot,
    questionText: missingSlot === 'divisor'
      ? `An array totals ${dividend} and has ${quotient} columns. How many rows?`
      : `An array totals ${dividend} and has ${divisor} rows. How many columns?`,
    visual: 'array',
    hint1: `${dividend} ÷ ${known} = ?`,
    hint2: `Think of the multiplication fact: ? × ${known} = ${dividend}.`,
    explanation: `${divisor} × ${quotient} = ${dividend}, so the array has ${divisor} rows and ${quotient} columns.`,
    options: generateDistractors(correctAnswer, 1, 10),
    correctAnswer,
    dimWord,
  };
}

// Q6: Word problem — partition/sharing style ("share equally among friends")
function genQ6(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const name = pick(englishNames);
  const c = pick(contexts);
  return {
    id, type: 'wordProblemSharing', world: 0, difficulty: diff,
    divisor, quotient, dividend, missingSlot: 'quotient',
    questionText: `${name} has ${dividend} ${c.obj} and wants to share them equally among ${divisor} friends. How many ${c.obj} will each friend get?`,
    visual: 'word', itemEmoji: c.emoji, characterName: name, objectName: c.obj,
    hint1: `${name} is sharing ${dividend} ${c.obj} equally.`,
    hint2: `${dividend} ÷ ${divisor} = ?`,
    explanation: `${dividend} ÷ ${divisor} = ${quotient}. Each friend gets ${quotient} ${c.obj}.`,
    options: generateDistractors(quotient, 1, 10),
    correctAnswer: quotient,
  };
}

// Q7: Word problem — quotition/grouping style ("how many boxes are needed")
function genQ7(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const name = pick(englishNames);
  const c = pick(contexts);
  const needPhrase = pronoun(name) === 'she' ? 'does she' : 'does he';
  return {
    id, type: 'wordProblemGrouping', world: 0, difficulty: diff,
    divisor, quotient, dividend, missingSlot: 'divisor',
    questionText: `${name} has ${dividend} ${c.obj} and puts ${quotient} ${c.obj} in each ${singular(c.container)}. How many ${c.container} ${needPhrase} need?`,
    visual: 'word', itemEmoji: c.emoji, characterName: name, objectName: c.obj,
    hint1: `Count how many groups of ${quotient} fit into ${dividend}.`,
    hint2: `${dividend} ÷ ${quotient} = ?`,
    explanation: `${dividend} ÷ ${quotient} = ${divisor}. ${name} needs ${divisor} ${c.container}.`,
    options: generateDistractors(divisor, 1, 10),
    correctAnswer: divisor,
  };
}

// Q8: Which multiplication fact helps solve this division? (multiple choice facts)
function genQ8(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const correctAnswer = `${divisor} × ${quotient} = ${dividend}`;
  return {
    id, type: 'missingMultHelper', world: 0, difficulty: diff,
    divisor, quotient, dividend, missingSlot: 'none',
    questionText: `Which multiplication fact helps you solve ${dividend} ÷ ${divisor}?`,
    visual: 'choices',
    hint1: `Find the fact where ${divisor} times a number equals ${dividend}.`,
    hint2: `${divisor} × ${quotient} = ${dividend}.`,
    explanation: `${divisor} × ${quotient} = ${dividend}, so this fact also tells you ${dividend} ÷ ${divisor} = ${quotient}.`,
    options: generateFactDistractors(divisor, quotient, dividend),
    correctAnswer,
  };
}

// Q9: True / False — division fact derived from a multiplication fact
function genQ9(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const isTrue = Math.random() > 0.5;
  const offset = Math.random() > 0.5 ? 1 : -1;
  const fakeQuotient = Math.max(1, quotient + offset);
  const displayedQuotient = isTrue ? quotient : fakeQuotient;
  return {
    id, type: 'trueFalseFactFamily', world: 0, difficulty: diff,
    divisor, quotient: displayedQuotient, dividend, missingSlot: 'none',
    questionText: `${divisor} × ${quotient} = ${dividend}. Is it true that ${dividend} ÷ ${divisor} = ${displayedQuotient}?`,
    visual: 'truefalse',
    hint1: `Multiply ${divisor} × ${displayedQuotient} and compare to ${dividend}.`,
    hint2: `${divisor} × ${quotient} actually equals ${dividend}.`,
    explanation: `${dividend} ÷ ${divisor} = ${quotient}, so the statement is ${isTrue ? 'True ✓' : 'False ✗'}.`,
    options: ['True', 'False'],
    correctAnswer: isTrue ? 'True' : 'False',
  };
}

// Q10: Mixed review — combines two formats at higher difficulty, fuels Boss Battle
function genQ10(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const useTriangle = Math.random() > 0.5;
  if (useTriangle) {
    const name = pick(englishNames);
    const c = pick(contexts);
    const missingSlot = pick(['dividend', 'divisor', 'quotient']);
    const correctAnswer = { dividend, divisor, quotient }[missingSlot];
    return {
      id, type: 'mixedReviewBoss', world: 0, difficulty: diff,
      divisor, quotient, dividend, missingSlot,
      questionText: `${name} is sorting ${c.obj}: ${divisor} × ${quotient} = ${dividend}. Use the fact family to find the missing number.`,
      visual: 'mixed', mixedVisual: 'triangle',
      hint1: `${divisor} × ${quotient} = ${dividend} — use this to fill in the blank.`,
      hint2: `Rearrange the fact family triangle.`,
      explanation: `${dividend} ÷ ${divisor} = ${quotient}, and ${divisor} × ${quotient} = ${dividend}.`,
      options: generateDistractors(correctAnswer, missingSlot === 'dividend' ? 0 : 1, missingSlot === 'dividend' ? 100 : 10),
      correctAnswer,
    };
  }
  const missingSlot = Math.random() > 0.5 ? 'divisor' : 'quotient';
  const correctAnswer = missingSlot === 'divisor' ? divisor : quotient;
  const known = missingSlot === 'divisor' ? quotient : divisor;
  return {
    id, type: 'mixedReviewBoss', world: 0, difficulty: diff,
    divisor, quotient, dividend, missingSlot,
    questionText: `Boss Challenge: An array totals ${dividend} with ${known} ${missingSlot === 'divisor' ? 'columns' : 'rows'}. How many ${missingSlot === 'divisor' ? 'rows' : 'columns'}?`,
    visual: 'mixed', mixedVisual: 'array',
    hint1: `${dividend} ÷ ${known} = ?`,
    hint2: `Think: ? × ${known} = ${dividend}.`,
    explanation: `${divisor} × ${quotient} = ${dividend}.`,
    options: generateDistractors(correctAnswer, 1, 10),
    correctAnswer,
  };
}

const DISTRIBUTION = [
  ['factFamilyTriangle',    genQ1,  [5, 3, 2]],
  ['multToDivFlip',         genQ2,  [4, 4, 2]],
  ['divisionSentenceBlank', genQ3,  [5, 3, 2]],
  ['equalGroupsSplit',      genQ4,  [3, 4, 3]],
  ['arrayDivision',         genQ5,  [4, 4, 2]],
  ['wordProblemSharing',    genQ6,  [3, 4, 3]],
  ['wordProblemGrouping',   genQ7,  [3, 4, 3]],
  ['missingMultHelper',     genQ8,  [4, 4, 2]],
  ['trueFalseFactFamily',   genQ9,  [5, 3, 2]],
  ['mixedReviewBoss',       genQ10, [2, 3, 5]],
];

export function generateSessionQuestions() {
  let all = [];
  let counter = 1;
  for (const [type, genFn, [e, m, h]] of DISTRIBUTION) {
    for (let i = 0; i < e; i++) all.push(genFn(`${type}_${counter++}`, 1));
    for (let i = 0; i < m; i++) all.push(genFn(`${type}_${counter++}`, 2));
    for (let i = 0; i < h; i++) all.push(genFn(`${type}_${counter++}`, 3));
  }
  all = shuffleArray(all);
  all.forEach((q, idx) => { q.world = Math.floor(idx / 10); });
  return all;
}

export const BADGE_TESTS = {
  first_flip:          (s) => s.totalScore > 0,
  hot_streak:          (s) => s.maxStreak >= 5,
  fact_family_star:    (s) => s.simulateDone,
  division_master:     (s) => s.totalQuestions > 0 && s.totalScore / s.totalQuestions >= 0.8,
  perfect_split:       (s) => s.worldResults.some(w => w && w.correct === w.total),
  boss_slayer:         (s) => s.bossWon,
  full_journey:        (s) => s.reflectDone,
};

export function checkBadges(sessionState) {
  return BADGES.filter(b => (BADGE_TESTS[b.id] ? BADGE_TESTS[b.id](sessionState) : false));
}

export function scoreAnswer({ isCorrect, isFirstTry, streak }) {
  if (!isCorrect) return { xp: 0, newStreak: 0 };
  let xp = isFirstTry ? 10 : 5;
  const newStreak = streak + 1;
  if (newStreak >= 5 && newStreak % 5 === 0) xp += 5;
  return { xp, newStreak };
}

export function calcStars(correctCount, totalCount = 10) {
  const pct = totalCount > 0 ? correctCount / totalCount : 0;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}

export function isWorldUnlocked() {
  return true; // direct phase/world switching is allowed throughout
}

// exported for reuse by Simulate stations (Split & Share, Flip the Fact, Division Sentence)
export { genFactFamily, contexts, englishNames, pronoun, pick, singular, randInt, shuffleArray, generateDistractors };
