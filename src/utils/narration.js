// src/utils/narration.js
// Narration script builder for DivisionQuest
// Strictly matches on-screen text 1:1

export const say       = (text) => ({ text, style: 'statement' });
export const ask       = (text) => ({ text, style: 'question' });
export const cheer     = (text) => ({ text, style: 'celebration' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think     = (text) => ({ text, style: 'thinking' });
export const instruct  = (text) => ({ text, style: 'instruction' });
export const encourage = (text) => ({ text, style: 'encouragement' });

export function wonderNarration() {
  return [
    say("Welcome to DivisionQuest! Let's investigate the big division mystery!"),
    say("Max has twelve juicy mangoes at his fruit stand, arranged neatly into three equal rows."),
    ask("How many mangoes are in each row, and how can multiplication facts help us divide in a flash?"),
    cheer("Let's investigate how equal sharing and fact families work!"),
  ];
}

export function storyNarration(panel) {
  const scripts = [
    [
      say("Max stacked his fresh mangoes into neat equal rows at his fruit stand this morning."),
      say("A customer wants to know how many mangoes are in each row, and Max has forgotten!"),
      think("He only remembers there are twelve mangoes in total, arranged into three equal rows."),
      ask("How many mangoes are in each row?"),
    ],
    [
      say("Sophie grins and steps up to help."),
      say("We already know three times four equals twelve from our multiplication practice!"),
      say("If three equal rows make twelve in total, then each row must have four mangoes — because three groups of four make twelve!"),
      cheer("Three times four equals twelve, so twelve divided by three equals four!"),
    ],
    [
      say("Flip the Fox hops onto the fruit stand with a big smile."),
      say("Multiplication and division are best friends — they always travel in a fact family!"),
      say("If three times four equals twelve, then twelve divided by three equals four, AND twelve divided by four equals three."),
      cheer("Same three numbers — just flipped around!"),
    ],
    [
      say("Max beams proudly and tells his happy customer: There are four mangoes in every row!"),
      say("He hands Sophie a ripe mango as a thank-you."),
      say("Now I'll just flip my multiplication facts whenever I need to divide!"),
      cheer("Multiplication facts — the fast, super secret way to divide!"),
    ],
  ];

  return scripts[panel] || scripts[0];
}

export function simStationIntro(stationIdx) {
  const intros = [
    [
      instruct("Welcome to Station A — Equal Sharing Bakery Lab!"),
      instruct("Deal cookies equally into each plate. Tap cookies to distribute them, verify that each plate has the exact same number, and complete the division sentence!"),
    ],
    [
      instruct("Welcome to Station B — Array Box Packing Lab!"),
      instruct("Arrange the chocolate treats into equal rows and columns to fit inside the gift box. See how rows times columns equals total!"),
    ],
    [
      instruct("Welcome to Station C — Frog Jump Number Line Lab!"),
      instruct("Hop backwards from the starting number down to zero in equal leaps. Count the hops to see that division is repeated subtraction!"),
    ],
    [
      instruct("Welcome to Station D — Fact Family Triangle Detective!"),
      instruct("Investigate the mystery number triangle! Find the missing family member and unlock both matching division equations!"),
    ],
  ];

  return intros[stationIdx] || intros[0];
}

export function playQuestionNarration(questionText) {
  return [
    ask(questionText)
  ];
}

export function playCorrectNarration(streak = 1) {
  if (streak >= 5) {
    return [cheer("Incredible streak! You are unstoppable! 🔥")];
  }
  if (streak >= 3) {
    return [cheer("Awesome! Three in a row! ⭐")];
  }
  return [cheer("Spot on! That's correct! 🎉")];
}

export function playWrongNarration() {
  return [
    think("Not quite — check the hint, flip the multiplication fact, and try again! 💡")
  ];
}

export function playHint1Narration() {
  return [
    encourage("Here's your first hint! Think about the related multiplication fact.")
  ];
}

export function playHint2Narration() {
  return [
    encourage("Here's your final clue! Divide the total by the number of groups.")
  ];
}

export function districtCompleteNarration() {
  return [
    cheer("World Complete! Spectacular job on this division district! 🌟")
  ];
}

export function bossStartNarration() {
  return [
    emphasize("The Boss Battle begins! Answer correctly to defeat the boss and claim your badge!")
  ];
}

export function bossWinNarration() {
  return [
    cheer("Victory! You defeated the boss and claimed the World Badge! 👑")
  ];
}

export function reflectNarration() {
  return [
    say("Welcome to the Reflect Phase! Let's review the key division concepts and check your scorecard! 📓")
  ];
}

export function reflectCompleteNarration() {
  return [
    cheer("Outstanding! You have mastered division, equal sharing, arrays, and fact families! You are a true Division Grand Master! 🏆")
  ];
}
