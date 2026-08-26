// src/utils/badgeEngine.js
// Badge Definitions and Unlock Engine for DivisionQuest

export const BADGES = [
  {
    id: 'first_flip',
    label: 'First Flip',
    icon: '🏅',
    description: 'Answered your first division question correctly',
  },
  {
    id: 'hot_streak',
    label: 'Flame Streak',
    icon: '🔥',
    description: 'Achieved a streak of 5 correct answers in a row',
  },
  {
    id: 'sharing_champ',
    label: 'Sharing Champ',
    icon: '🧺',
    description: 'Completed all 4 interactive Simulate stations',
  },
  {
    id: 'boss_slayer',
    label: 'Boss Slayer',
    icon: '👑',
    description: 'Defeated a World Boss in epic battle',
  },
  {
    id: 'division_master',
    label: 'Division Master',
    icon: '🏆',
    description: 'Completed all 10 worlds with flying colors',
  },
  {
    id: 'perfect_split',
    label: 'Perfect Split',
    icon: '💎',
    description: 'Scored a perfect 10/10 in any world',
  },
  {
    id: 'full_journey',
    label: 'Grand Master',
    icon: '🌟',
    description: 'Completed the entire learning journey & reflect phase',
  },
];

export function checkBadges(state) {
  const unlocked = [];

  const totalCorrect = state?.districtCorrect?.reduce((s, c) => s + (c || 0), 0) || 0;
  if (totalCorrect >= 1) unlocked.push('first_flip');
  if (state?.maxStreak >= 5) unlocked.push('hot_streak');
  if (state?.simStationsComplete?.every(Boolean)) unlocked.push('sharing_champ');
  if (state?.districtCorrect?.some(c => c >= 10)) unlocked.push('perfect_split');
  if (state?.phaseComplete?.play || state?.currentQuestion >= 100) unlocked.push('division_master');
  if (state?.phaseComplete?.reflect) unlocked.push('full_journey');

  return unlocked;
}
