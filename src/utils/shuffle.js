// src/utils/shuffle.js
// Question array shuffling for session initialization

export function generateSessionQuestions(bank) {
  if (typeof bank?.generateSessionQuestions === 'function') {
    return bank.generateSessionQuestions();
  }
  return [];
}
