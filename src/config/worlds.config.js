// src/config/worlds.config.js
export const WORLDS = [
  { id: 0, name: 'Fruit Market',       emoji: '🍎', accent: '#ff6f61',
    description: 'Divide mangoes and apples using the ×2 table',
    tableFocus: 2,
    boss: { name: 'Stall Boss',    emoji: '🍉', reward: 'Market Star Badge 🍎' } },
  { id: 1, name: 'Toy Box Town',       emoji: '🧸', accent: '#ab47bc',
    description: "Share toys equally in Sophie's playroom",
    tableFocus: 2,
    boss: { name: 'Toy Boss',      emoji: '🪀', reward: 'Toy Champ Badge 🧸' } },
  { id: 2, name: 'Sticker Studio',     emoji: '🎨', accent: '#ec407a',
    description: 'Split sticker sheets using the ×3 table',
    tableFocus: 3,
    boss: { name: 'Sticker Boss',  emoji: '🖍️', reward: 'Studio Star Badge 🎨' } },
  { id: 3, name: 'Bakery Bites',       emoji: '🧁', accent: '#ffa726',
    description: 'Divide treats fairly at the neighbourhood bakery',
    tableFocus: 3,
    boss: { name: 'Oven Boss',     emoji: '🍞', reward: 'Bakery Badge 🧁' } },
  { id: 4, name: 'Pet Parade',         emoji: '🐶', accent: '#66bb6a',
    description: 'Share treats and toys using the ×4 table',
    tableFocus: 4,
    boss: { name: 'Parade Boss',   emoji: '🐾', reward: 'Pet Pal Badge 🐶' } },
  { id: 5, name: 'Sports Day',         emoji: '🏀', accent: '#29b6f6',
    description: 'Divide players into equal teams using the ×4 table',
    tableFocus: 4,
    boss: { name: 'Coach Boss',    emoji: '🥅', reward: 'Sports Badge 🏀' } },
  { id: 6, name: 'Garden Patch',       emoji: '🌻', accent: '#c0ca33',
    description: 'Plant rows evenly using the ×5 table',
    tableFocus: 5,
    boss: { name: 'Bloom Boss',    emoji: '🌼', reward: 'Garden Badge 🌻' } },
  { id: 7, name: 'Party Planners',     emoji: '🎈', accent: '#5c6bc0',
    description: 'Share party hats and balloons using the ×10 table',
    tableFocus: 10,
    boss: { name: 'Party Boss',    emoji: '🎉', reward: 'Planner Badge 🎈' } },
  { id: 8, name: 'Space Explorers',    emoji: '🚀', accent: '#283593',
    description: 'Mixed review of ×2 through ×5 on a rocket launch site',
    tableFocus: 'mixed-2-5',
    boss: { name: 'Comet Boss',    emoji: '☄️', reward: 'Space Badge 🚀' } },
  { id: 9, name: 'Fact Family Castle', emoji: '🏰', accent: '#00bcd4',
    description: "Master every fact family at Flip the Fox's home",
    tableFocus: 'mixed-all',
    boss: { name: 'Fox King',      emoji: '👑', reward: 'Division Master Badge 👑' } },
];

// ── Play modes (within each world) ──
export const PLAY_MODES = [
  {
    id: 'guided',
    name: 'Guided Practice',
    icon: '🧭',
    desc: '5 questions with hints, no time pressure',
    questionCount: 5,
    hints: true,
    timed: false,
    lives: false,
  },
  {
    id: 'independent',
    name: 'Independent Practice',
    icon: '✍️',
    desc: '10 questions, no hints, full XP',
    questionCount: 10,
    hints: false,
    timed: false,
    lives: false,
  },
  {
    id: 'timed',
    name: 'Timed Challenge',
    icon: '⏱️',
    desc: '8 questions in 60 seconds, bonus XP',
    questionCount: 8,
    hints: false,
    timed: true,
    timeLimit: 60,
    lives: false,
  },
  {
    id: 'boss',
    name: 'Boss Battle',
    icon: '👑',
    desc: '5 questions, 3 lives — defeat the boss!',
    questionCount: 5,
    hints: false,
    timed: false,
    lives: true,
  },
];

// ── Badges ──
export const BADGES = [
  { id: 'first_flip',        name: 'First Flip',          icon: '🏅', desc: 'First correct division-by-recall answer' },
  { id: 'hot_streak',        name: 'Hot Streak',          icon: '🔥', desc: '5 consecutive correct' },
  { id: 'fact_family_star',  name: 'Fact Family Star',    icon: '🥈', desc: 'Completed Simulate' },
  { id: 'division_master',   name: 'Division Master',     icon: '🥇', desc: '80%+ correct overall' },
  { id: 'perfect_split',     name: 'Perfect Split',       icon: '💎', desc: 'A perfect world score' },
  { id: 'boss_slayer',       name: 'Boss Slayer',         icon: '👑', desc: 'Defeated a boss battle' },
  { id: 'full_journey',      name: 'Full Journey',        icon: '🌟', desc: 'Completed every phase' },
];

// ── XP economy ──
export const XP_REWARDS = {
  CORRECT: 10,
  STREAK_BONUS: 15, // on 5+ streak (replaces base)
  STATION_COMPLETE: 20,
  WORLD_COMPLETE: 50,
  BOSS_WIN: 100,
};

// ── The only legal divisors / multiplicands for this module (MOE P2 scope) ──
export const TABLES = [2, 3, 4, 5, 10];
