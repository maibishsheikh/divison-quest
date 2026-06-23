// src/features/story/storyScripts/slides.js
//
// All 4 story slides for "Max's Mango Muddle".
// No artwork has been supplied yet — StoryPhase renders a blank
// placeholder frame per slide instead of a photo (see SlideImage in
// StoryPhase.jsx). Drop real PNGs into src/assets/story/ later
// (1.png – 4.png) and they will be picked up automatically.

export const STORY_SLIDES = [
  {
    title: "Max's Mango Muddle 🥭",
    text: "Max stacked his mangoes into neat equal rows at his fruit stand this morning — but now a customer wants to know how many mangoes are in each row, and Max has forgotten! He only remembers there are 12 mangoes in total, arranged into 3 equal rows.",
    highlight: "🤔  How many mangoes are in each row?",
    answer: null,
    narrationIdx: 0,
  },
  {
    title: 'Sophie Remembers a Fact! ✖️',
    text: 'Sophie grins. "We already know 3 × 4 = 12 from multiplication practice! If 3 equal rows make 12 in total, then each row must have 4 mangoes — because 3 groups of 4 make 12!"',
    highlight: '✖️  3 × 4 = 12, so 12 ÷ 3 = 4!',
    answer: null,
    narrationIdx: 1,
  },
  {
    title: 'Flip the Fact! 🦊',
    text: 'Flip the Fox hops onto the stand. "Multiplication and division are best friends — they always travel in a family! If 3 × 4 = 12, then 12 ÷ 3 = 4 AND 12 ÷ 4 = 3. Same three numbers — just flipped around!"',
    highlight: '🧩  Fact Family: 3 × 4 = 12 · 12 ÷ 3 = 4 · 12 ÷ 4 = 3',
    answer: null,
    narrationIdx: 2,
  },
  {
    title: 'Max Never Loses Count Again 🚀',
    text: 'Max beams and quickly tells his customer: "4 mangoes in every row!" He hands Sophie a mango as a thank-you. "Now I\'ll just flip my multiplication facts instead of recounting every time!"',
    highlight: '🚀  Multiplication facts — the fast way to divide!',
    answer: null,
    narrationIdx: 3,
  },
];
