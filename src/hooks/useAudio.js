// src/hooks/useAudio.js
// Custom React Hook for Audio & Narration in DivisionQuest

import { useCallback } from 'react';
import { playNarrationSegments, stopNarration, sounds } from '../utils/audio.js';

export function useAudio(audioEnabled = true) {
  const narrate = useCallback(
    (segments) => {
      playNarrationSegments(segments, audioEnabled);
    },
    [audioEnabled]
  );

  const stopAll = useCallback(() => {
    stopNarration();
  }, []);

  return {
    narrate,
    stopAll,
    sounds,
    audioEnabled,
  };
}

export default useAudio;
