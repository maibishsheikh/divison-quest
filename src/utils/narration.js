// src/utils/narration.js
//
// Semantic helper functions wrap narration text with an ElevenLabs
// "style" tag. Every string here MUST exactly match the on-screen
// text shown in UI components (1:1 parity) and the `phrases` array
// in scripts/generate_audio.js, so audioMap.js lookups succeed.

export const say       = (text) => ({ text, style: 'statement' });
export const ask       = (text) => ({ text, style: 'question' });
export const cheer     = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think     = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct  = (text) => ({ text, style: 'instruction' });

export {
  VOICE_SETTINGS,
  VOICE_ID,
  VOICE_MODEL,
} from '../config/audio.config.js';

// ─── INTRO ────────────────────────────────────────────────────────────────
export function introNarration() {
  return [cheer("Let's learn to divide using multiplication facts you already know!")];
}

// ─── WONDER ──────────────────────────────────────────────────────────────
// Narrates the EXACT question + subtext shown on screen (built from the
// WONDER_QUESTIONS entry itself) so audio/visual text can never drift apart.
export function wonderHookNarration(wonder) {
  if (!wonder) return [];
  return [
    cheer(`Hmm, I wonder! ${wonder.question}`),
    think(wonder.subtext),
  ];
}

// ─── STORY — "Max's Mango Muddle" ─────────────────────────────────────────
// Each entry is the single narrated segment for that slide and is set to be
// word-for-word identical to that slide's story-body paragraph (PRD §13:
// "every slide is read aloud in full, word-for-word matching the body text").
export const storyNarrations = {
  divisionFacts: [
    say("Max stacked his mangoes into neat equal rows at his fruit stand this morning — but now a customer wants to know how many mangoes are in each row, and Max has forgotten! He only remembers there are 12 mangoes in total, arranged into 3 equal rows."),
    say('Sophie grins. "We already know 3 times 4 equals 12 from multiplication practice! If 3 equal rows make 12 in total, then each row must have 4 mangoes — because 3 groups of 4 make 12!"'),
    say('Flip the Fox hops onto the stand. "Multiplication and division are best friends — they always travel in a family! If 3 times 4 equals 12, then 12 divided by 3 equals 4 AND 12 divided by 4 equals 3. Same three numbers — just flipped around!"'),
    celebrate('Max beams and quickly tells his customer: "4 mangoes in every row!" He hands Sophie a mango as a thank-you. "Now I\'ll just flip my multiplication facts instead of recounting every time!"'),
  ],
};

// ─── SIMULATE ────────────────────────────────────────────────────────────
const SIMULATION_NARRATIONS = [
  [instruct('Station one — Split and Share! Tap to deal objects equally into each basket. Once every object is placed, tell us how many ended up in each one. Let\'s go!')],
  [instruct('Station two — Flip the Fact! Look at the fact family triangle. Find the missing number to complete the family. Look carefully!')],
  [instruct('Final station — Division Sentence! You will see a division sentence with one blank. Think of the matching multiplication fact first, then use the number pad to fill it in. You\'ve got this!')],
];

export function simulationStationNarration(stationIndex) {
  return SIMULATION_NARRATIONS[stationIndex] ?? [];
}

// ─── PLAY ─────────────────────────────────────────────────────────────────
export const CORRECT_NARRATIONS = [
  cheer("Excellent! You've got it!"),
  cheer('Brilliant! Keep going!'),
  cheer("That's exactly right! Well done!"),
];

export const WRONG_NARRATIONS = [
  think('Not quite, but good try! Remember to flip the multiplication fact.'),
  think('Almost! Check the fact family carefully and try again.'),
];

export function bossBattleNarration() {
  return [emphasize('The Boss Battle begins! Answer the questions correctly to defeat the boss and claim your Division Master trophy!')];
}

export function bossWinNarration() {
  return [celebrate('You defeated the boss! The Golden Division Trophy is yours!')];
}

// ─── REFLECT ────────────────────────────────────────────────────────────
export function reflectIntroNarration() {
  return [say("Let's see how far you've come on your division journey!")];
}
