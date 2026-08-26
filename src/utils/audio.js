// src/utils/audio.js
// Core HTML5 Audio & ElevenLabs Playback Engine for DivisionQuest

import { audioMap } from './audioMap.js';

let currentAudio = null;
let currentPlaylist = [];
let currentIndex = 0;
let isPlaying = false;
let stopRequested = false;

const elevenLabsCache = new Map();

// Helper to synthesize cheerful sound effects using Web Audio API
function playSynthSound(type) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    if (type === 'correct') {
      // Cheerful chime: C5 -> E5 -> G5
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.09);
        gain.gain.setValueAtTime(0.2, ctx.currentTime + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.09 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.09);
        osc.stop(ctx.currentTime + idx * 0.09 + 0.35);
      });
    } else if (type === 'wrong') {
      // Gentle boing: 220Hz -> 180Hz
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(160, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.25);
    } else if (type === 'badge' || type === 'levelUp') {
      // Fanfare: C5 -> E5 -> G5 -> C6
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
        gain.gain.setValueAtTime(0.25, ctx.currentTime + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.1);
        osc.stop(ctx.currentTime + idx * 0.1 + 0.4);
      });
    } else if (type === 'defeat') {
      // Minor fall
      const notes = [400, 370, 330, 280];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.12);
        gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.12 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.12);
        osc.stop(ctx.currentTime + idx * 0.12 + 0.3);
      });
    } else if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.05);
    }
  } catch {
    // Ignore audio context autoplay restrictions
  }
}

export const sounds = {
  correct: () => playSynthSound('correct'),
  wrong:   () => playSynthSound('wrong'),
  badge:   () => playSynthSound('badge'),
  levelUp: () => playSynthSound('levelUp'),
  defeat:  () => playSynthSound('defeat'),
  click:   () => playSynthSound('click'),
};

export async function getAudioUrl(text, style = 'statement') {
  // 1. Static asset lookup
  if (audioMap && audioMap[text]) {
    return audioMap[text];
  }

  // 2. Memory cache check
  if (elevenLabsCache.has(text)) {
    return elevenLabsCache.get(text);
  }

  // 3. Dynamic generation if API key is present
  const apiKey = import.meta.env?.VITE_ELEVENLABS_API_KEY;
  if (!apiKey) {
    return null; // Silent skip as per specification
  }

  try {
    const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: {
          stability: 0.65,
          similarity_boost: 0.80,
          style: 0.30,
          use_speaker_boost: true,
        },
      }),
    });

    if (!response.ok) return null;
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    elevenLabsCache.set(text, url);
    return url;
  } catch {
    return null;
  }
}

export function stopNarration() {
  stopRequested = true;
  isPlaying = false;
  currentPlaylist = [];
  currentIndex = 0;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
}

async function playNextInQueue(enabled = true) {
  if (stopRequested || !enabled || currentIndex >= currentPlaylist.length) {
    isPlaying = false;
    return;
  }

  const segment = currentPlaylist[currentIndex];
  currentIndex++;

  const text = typeof segment === 'string' ? segment : segment?.text;
  const style = typeof segment === 'object' ? segment?.style : 'statement';
  if (!text) {
    playNextInQueue(enabled);
    return;
  }

  // Eagerly preload next segment
  if (currentIndex < currentPlaylist.length) {
    const nextSeg = currentPlaylist[currentIndex];
    const nextText = typeof nextSeg === 'string' ? nextSeg : nextSeg?.text;
    if (nextText) getAudioUrl(nextText, nextSeg?.style);
  }

  const url = await getAudioUrl(text, style);
  if (stopRequested || !enabled) return;

  if (!url) {
    // Missing audio -> pause briefly and continue silently
    setTimeout(() => {
      if (!stopRequested && isPlaying) playNextInQueue(enabled);
    }, 1200);
    return;
  }

  currentAudio = new Audio(url);
  currentAudio.onended = () => {
    currentAudio = null;
    if (!stopRequested && isPlaying) {
      playNextInQueue(enabled);
    }
  };
  currentAudio.onerror = () => {
    currentAudio = null;
    if (!stopRequested && isPlaying) {
      playNextInQueue(enabled);
    }
  };

  try {
    await currentAudio.play();
  } catch {
    if (!stopRequested && isPlaying) {
      playNextInQueue(enabled);
    }
  }
}

export function playNarrationSegments(segments, enabled = true) {
  stopNarration();
  if (!enabled || !segments || segments.length === 0) return;

  stopRequested = false;
  isPlaying = true;
  currentPlaylist = Array.isArray(segments) ? segments : [segments];
  currentIndex = 0;

  playNextInQueue(enabled);
}

export default {
  sounds,
  getAudioUrl,
  playNarrationSegments,
  stopNarration,
};
