// src/data/questionBank.js
// Procedural Question Bank for DivisionQuest (Grade 2–3 Division)

export const DISTRICTS = [
  {
    id: 0,
    name: 'Fruit Market',
    icon: '🍎',
    theme: 'fruit',
    accent: '#ff6f61',
    description: 'Divide mangoes and apples into equal baskets using the ×2 table',
    tableFocus: 2,
    boss: {
      name: 'Stall Boss Melono',
      emoji: '🍉',
      reward: 'Market Star Badge 🍎',
      title: 'Master of the Fruit Stalls',
    },
  },
  {
    id: 1,
    name: 'Toy Box Town',
    icon: '🧸',
    theme: 'toys',
    accent: '#ab47bc',
    description: "Share toys and blocks equally in Sophie's playroom",
    tableFocus: 2,
    boss: {
      name: 'Robo-Toy Boss',
      emoji: '🤖',
      reward: 'Toy Champ Badge 🧸',
      title: 'Guardian of the Toy Chest',
    },
  },
  {
    id: 2,
    name: 'Sticker Studio',
    icon: '🎨',
    theme: 'stickers',
    accent: '#ec407a',
    description: 'Split sticker sheets and glitter packs using the ×3 table',
    tableFocus: 3,
    boss: {
      name: 'Prisma Chameleon',
      emoji: '🦎',
      reward: 'Studio Star Badge 🎨',
      title: 'Grand Art Director',
    },
  },
  {
    id: 3,
    name: 'Bakery Bites',
    icon: '🧁',
    theme: 'bakery',
    accent: '#ffa726',
    description: 'Divide muffins, cookies, and pastries fairly among party plates',
    tableFocus: 3,
    boss: {
      name: 'Chef Gingerbeard',
      emoji: '👨‍🍳',
      reward: 'Bakery Master Badge 🧁',
      title: 'Head Pastry Chef',
    },
  },
  {
    id: 4,
    name: 'Pet Parade',
    icon: '🐶',
    theme: 'pets',
    accent: '#66bb6a',
    description: 'Share pet treats and chew bones using the ×4 table',
    tableFocus: 4,
    boss: {
      name: 'General Paws',
      emoji: '🐕',
      reward: 'Pet Pal Badge 🐶',
      title: 'Leader of the Pack',
    },
  },
  {
    id: 5,
    name: 'Sports Day',
    icon: '🏀',
    theme: 'sports',
    accent: '#29b6f6',
    description: 'Divide energetic players into equal relay and ball teams',
    tableFocus: 4,
    boss: {
      name: 'Coach Bruno Bear',
      emoji: '🐻',
      reward: 'Sports Champ Badge 🏀',
      title: 'Master Coach',
    },
  },
  {
    id: 6,
    name: 'Garden Patch',
    icon: '🌻',
    theme: 'garden',
    accent: '#c0ca33',
    description: 'Plant flower bulbs and seeds evenly in rows using the ×5 table',
    tableFocus: 5,
    boss: {
      name: 'King Sunflower',
      emoji: '🌻',
      reward: 'Green Thumb Badge 🌼',
      title: 'Lord of the Blossoms',
    },
  },
  {
    id: 7,
    name: 'Party Planners',
    icon: '🎈',
    theme: 'party',
    accent: '#5c6bc0',
    description: 'Share party hats, goodie bags, and balloons using the ×10 table',
    tableFocus: 10,
    boss: {
      name: 'Jester Pinata',
      emoji: '🪅',
      reward: 'Party Planner Badge 🎈',
      title: 'Master of Festivities',
    },
  },
  {
    id: 8,
    name: 'Space Explorers',
    icon: '🚀',
    theme: 'space',
    accent: '#3f51b5',
    description: 'Mixed division missions of ×2 through ×5 on the launch pad',
    tableFocus: 'mixed',
    boss: {
      name: 'Comet Golem',
      emoji: '☄️',
      reward: 'Space Voyager Badge 🚀',
      title: 'Cosmic Navigator',
    },
  },
  {
    id: 9,
    name: 'Fact Family Castle',
    icon: '🏰',
    theme: 'castle',
    accent: '#7c5cbf',
    description: "Master all fact families and defeat King Fox to become Grand Master",
    tableFocus: 'all',
    boss: {
      name: 'King Fox the Wise',
      emoji: '👑',
      reward: 'Division Grand Master Badge 🏆',
      title: 'Ruler of the Numbers',
    },
  },
];

export const TABLES = [2, 3, 4, 5, 10];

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

function generateDistractors(correct, min = 1, max = 20) {
  const opts = new Set([correct]);
  const offsets = [1, 2, 3, -1, -2, -3, 5, -5];
  const shuffled = shuffleArray(offsets);
  for (const off of shuffled) {
    if (opts.size >= 4) break;
    const candidate = correct + off;
    if (candidate >= min && candidate <= max) opts.add(candidate);
  }
  while (opts.size < 4) {
    opts.add(randInt(min, Math.max(max, correct + 8)));
  }
  return shuffleArray([...opts]).slice(0, 4);
}

function genFactFamily(diff = 1) {
  const divisor = TABLES[randInt(0, TABLES.length - 1)];
  let quotient;
  if (diff === 1) quotient = randInt(2, 5);
  else if (diff === 2) quotient = randInt(2, 10);
  else quotient = randInt(5, 10);
  return { divisor, quotient, dividend: divisor * quotient };
}

const englishNames = [
  'Emma', 'James', 'Oliver', 'Sophie', 'Lucas', 'Mia', 'Noah',
  'Ava', 'Ethan', 'Grace', 'Henry', 'Lily', 'Jack', 'Chloe', 'Ryan', 'Ella'
];

const contexts = [
  { obj: 'apples',   container: 'baskets', emoji: '🍎' },
  { obj: 'cupcakes', container: 'plates',  emoji: '🧁' },
  { obj: 'pencils',  container: 'boxes',   emoji: '✏️' },
  { obj: 'stickers', container: 'sheets',  emoji: '⭐' },
  { obj: 'cookies',  container: 'jars',    emoji: '🍪' },
  { obj: 'flowers',  container: 'vases',   emoji: '🌼' },
  { obj: 'mangoes',  container: 'crates',  emoji: '🥭' },
  { obj: 'marbles',  container: 'bags',    emoji: '🔵' },
  { obj: 'balloons', container: 'bunches', emoji: '🎈' },
  { obj: 'books',    container: 'shelves', emoji: '📚' },
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function singular(word) {
  return word.endsWith('s') ? word.slice(0, -1) : word;
}

// 1. Fact-Family Triangle
function genQ1(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const missingSlot = pick(['dividend', 'divisor', 'quotient']);
  const correctAnswer = { dividend, divisor, quotient }[missingSlot];
  return {
    id,
    category: 'FACT FAMILY TRIANGLE',
    questionText: `In the fact family triangle with top: ${missingSlot === 'dividend' ? '?' : dividend}, left: ${missingSlot === 'divisor' ? '?' : divisor}, right: ${missingSlot === 'quotient' ? '?' : quotient}, what is the missing number?`,
    hint1: `Remember: Top = Left × Right (${divisor} × ${quotient} = ${dividend}).`,
    hint2: `Flip the fact: ${dividend} ÷ ${divisor} = ${quotient}.`,
    explanation: `${dividend} ÷ ${divisor} = ${quotient}, because ${divisor} × ${quotient} = ${dividend}.`,
    options: generateDistractors(correctAnswer, 1, 100),
    correctAnswer,
  };
}

// 2. Mult to Div Flip
function genQ2(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const byDivisor = Math.random() > 0.5;
  const flipNum = byDivisor ? divisor : quotient;
  const correctAnswer = byDivisor ? quotient : divisor;
  return {
    id,
    category: 'FLIP THE FACT',
    questionText: `We know that ${divisor} × ${quotient} = ${dividend}. What is ${dividend} ÷ ${flipNum}?`,
    hint1: `Use the fact family: the same 3 numbers (${divisor}, ${quotient}, ${dividend}) travel together!`,
    hint2: `${dividend} divided by ${flipNum} gives the remaining family member.`,
    explanation: `Since ${divisor} × ${quotient} = ${dividend}, flipping gives ${dividend} ÷ ${flipNum} = ${correctAnswer}.`,
    options: generateDistractors(correctAnswer, 1, 20),
    correctAnswer,
  };
}

// 3. Division Sentence Blank
function genQ3(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const slot = pick(['quotient', 'divisor', 'dividend']);
  const text = slot === 'quotient'
    ? `${dividend} ÷ ${divisor} = ___`
    : slot === 'divisor'
    ? `${dividend} ÷ ___ = ${quotient}`
    : `___ ÷ ${divisor} = ${quotient}`;
  const correctAnswer = { dividend, divisor, quotient }[slot];
  return {
    id,
    category: 'DIVISION SENTENCE',
    questionText: `Fill in the missing number: ${text}`,
    hint1: `Think of the matching multiplication fact: ${divisor} × ${quotient} = ${dividend}.`,
    hint2: `Check your answer by multiplying back!`,
    explanation: `${dividend} ÷ ${divisor} = ${quotient}.`,
    options: generateDistractors(correctAnswer, 1, slot === 'dividend' ? 100 : 20),
    correctAnswer,
  };
}

// 4. Equal Groups Sharing
function genQ4(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const c = pick(contexts);
  return {
    id,
    category: 'EQUAL SHARING',
    questionText: `${dividend} ${c.obj} are shared equally into ${divisor} ${c.container}. How many ${c.obj} are in each ${singular(c.container)}?`,
    hint1: `Share ${dividend} items equally into ${divisor} groups.`,
    hint2: `${dividend} ÷ ${divisor} = ?`,
    explanation: `${dividend} ÷ ${divisor} = ${quotient}. Each ${singular(c.container)} gets ${quotient} ${c.obj}.`,
    options: generateDistractors(quotient, 1, 20),
    correctAnswer: quotient,
  };
}

// 5. Array Division
function genQ5(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  return {
    id,
    category: 'ARRAY MODEL',
    questionText: `An array grid has ${dividend} squares arranged in ${divisor} equal rows. How many columns are in each row?`,
    hint1: `Total = Rows × Columns (${divisor} × ? = ${dividend}).`,
    hint2: `${dividend} ÷ ${divisor} = ?`,
    explanation: `${divisor} rows of ${quotient} make ${dividend} squares in total (${dividend} ÷ ${divisor} = ${quotient}).`,
    options: generateDistractors(quotient, 1, 20),
    correctAnswer: quotient,
  };
}

// 6. Word Problem Sharing
function genQ6(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const name = pick(englishNames);
  const c = pick(contexts);
  return {
    id,
    category: 'WORD PROBLEM',
    questionText: `${name} has ${dividend} ${c.obj} and shares them equally among ${divisor} friends. How many ${c.obj} does each friend receive?`,
    hint1: `Divide the total (${dividend}) by the number of friends (${divisor}).`,
    hint2: `Think: ${divisor} × ? = ${dividend}.`,
    explanation: `${dividend} ÷ ${divisor} = ${quotient}. Each friend gets ${quotient} ${c.obj}.`,
    options: generateDistractors(quotient, 1, 20),
    correctAnswer: quotient,
  };
}

// 7. Word Problem Grouping (Quotition)
function genQ7(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const name = pick(englishNames);
  const c = pick(contexts);
  return {
    id,
    category: 'GROUPING PROBLEM',
    questionText: `${name} bakes ${dividend} ${c.obj} and packs ${quotient} ${c.obj} per ${singular(c.container)}. How many ${c.container} does ${name} fill?`,
    hint1: `Find how many groups of ${quotient} fit into ${dividend}.`,
    hint2: `${dividend} ÷ ${quotient} = ?`,
    explanation: `${dividend} ÷ ${quotient} = ${divisor}. ${name} fills ${divisor} ${c.container}.`,
    options: generateDistractors(divisor, 1, 20),
    correctAnswer: divisor,
  };
}

// 8. Missing Mult Helper Fact
function genQ8(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const correctAnswer = `${divisor} × ${quotient} = ${dividend}`;
  const distractors = [
    `${divisor} × ${quotient + 1} = ${divisor * (quotient + 1)}`,
    `${divisor + 1} × ${quotient} = ${(divisor + 1) * quotient}`,
    `${divisor} + ${quotient} = ${divisor + quotient}`,
  ];
  return {
    id,
    category: 'MULTIPLICATION HELPER',
    questionText: `Which multiplication fact helps you solve ${dividend} ÷ ${divisor}?`,
    hint1: `Look for the fact that multiplies ${divisor} to give ${dividend}.`,
    hint2: `${divisor} × ${quotient} = ${dividend}.`,
    explanation: `${divisor} × ${quotient} = ${dividend}, which proves that ${dividend} ÷ ${divisor} = ${quotient}.`,
    options: shuffleArray([correctAnswer, ...distractors]),
    correctAnswer,
  };
}

// 9. True or False Fact Family
function genQ9(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const isTrue = Math.random() > 0.5;
  const shownQuotient = isTrue ? quotient : quotient + 1;
  return {
    id,
    category: 'TRUE OR FALSE',
    questionText: `Is this statement TRUE or FALSE? "${dividend} ÷ ${divisor} = ${shownQuotient}"`,
    hint1: `Check by multiplying: ${divisor} × ${shownQuotient} = ?`,
    hint2: `${divisor} × ${quotient} = ${dividend}.`,
    explanation: `${dividend} ÷ ${divisor} is ${quotient}, so the statement is ${isTrue ? 'True' : 'False'}.`,
    options: ['True', 'False'],
    correctAnswer: isTrue ? 'True' : 'False',
  };
}

// 10. Mixed Boss Review
function genQ10(id, diff) {
  const { divisor, quotient, dividend } = genFactFamily(diff);
  const name = pick(englishNames);
  const c = pick(contexts);
  return {
    id,
    category: 'BOSS CHALLENGE',
    questionText: `Boss Trial: ${name} needs to divide ${dividend} ${c.obj} into ${divisor} equal ${c.container}. Use ${divisor} × ${quotient} = ${dividend} to find how many go into each ${singular(c.container)}.`,
    hint1: `Flip the multiplication fact to find the quotient!`,
    hint2: `${dividend} ÷ ${divisor} = ?`,
    explanation: `${dividend} ÷ ${divisor} = ${quotient}.`,
    options: generateDistractors(quotient, 1, 20),
    correctAnswer: quotient,
  };
}

const GENERATORS = [genQ1, genQ2, genQ3, genQ4, genQ5, genQ6, genQ7, genQ8, genQ9, genQ10];

export function generateSessionQuestions() {
  const questions = [];
  let count = 1;

  for (let world = 0; world < 10; world++) {
    const diff = world < 3 ? 1 : world < 7 ? 2 : 3;
    for (let q = 0; q < 10; q++) {
      const gen = GENERATORS[q % GENERATORS.length];
      const question = gen(`w${world + 1}_q${q + 1}_${count++}`, diff);
      question.world = world;
      questions.push(question);
    }
  }

  return questions;
}

export default { DISTRICTS, TABLES, generateSessionQuestions };
