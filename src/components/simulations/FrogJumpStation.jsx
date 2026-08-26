// src/components/simulations/FrogJumpStation.jsx
import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';

const CHALLENGES = [
  { start: 20, step: 5, emoji: '🐸' },
  { start: 18, step: 3, emoji: '🐰' },
  { start: 16, step: 4, emoji: '🦘' },
];

export default function FrogJumpStation({ onComplete, audioEnabled }) {
  const { sounds } = useAudio(audioEnabled);
  const [round, setRound] = useState(0);
  const [pos, setPos] = useState(20);
  const [jumps, setJumps] = useState(0);
  const [history, setHistory] = useState([]);
  const [solved, setSolved] = useState(false);

  const cur = CHALLENGES[round] || CHALLENGES[0];
  const targetJumps = cur.start / cur.step;

  function handleHop() {
    if (pos <= 0 || solved) return;
    sounds.click();
    const nextPos = Math.max(0, pos - cur.step);
    const nextJumps = jumps + 1;
    setPos(nextPos);
    setJumps(nextJumps);
    setHistory(prev => [...prev, `${pos} − ${cur.step} = ${nextPos}`]);

    if (nextPos === 0) {
      sounds.correct();
      setSolved(true);
    }
  }

  function handleReset() {
    setPos(cur.start);
    setJumps(0);
    setHistory([]);
    setSolved(false);
  }

  function handleNextRound() {
    if (round + 1 >= CHALLENGES.length) {
      sounds.badge();
      onComplete?.();
    } else {
      const nextR = round + 1;
      const nextChallenge = CHALLENGES[nextR];
      setRound(nextR);
      setPos(nextChallenge.start);
      setJumps(0);
      setHistory([]);
      setSolved(false);
    }
  }

  // Calculate percentage along track (0% is 0, 100% is cur.start)
  const pct = (pos / cur.start) * 100;

  return (
    <div className="station-container">
      {/* Instruction Bar */}
      <div className="station-instruction-bar">
        <span className="station-instruction-text">
          {cur.emoji} Hop backwards from {cur.start} to 0 in leaps of {cur.step}!
        </span>
        <span className="station-round-badge">
          Round {round + 1} / {CHALLENGES.length}
        </span>
      </div>

      {/* Interactive Board */}
      <div className="station-interactive-board">
        {/* Number line */}
        <div className="number-line-container">
          <div className="number-line-track">
            {/* Animated jumper */}
            <div
              className="frog-token"
              style={{ left: `${pct}%` }}
              title={`Current Position: ${pos}`}
            >
              {cur.emoji}
            </div>

            {/* Ticks from 0 to cur.start */}
            {Array.from({ length: targetJumps + 1 }).map((_, i) => {
              const val = i * cur.step;
              return (
                <div key={i} className="number-line-tick">
                  <div className="tick-mark" style={{ background: val === pos ? '#f59e0b' : '#ffffff' }} />
                  <span className="tick-num" style={{ color: val === pos ? '#f59e0b' : '#cbd5e1' }}>{val}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Subtraction Trail */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', minHeight: '36px' }}>
          {history.map((step, idx) => (
            <span
              key={idx}
              className="anim-bounce-in"
              style={{ background: 'rgba(255,255,255,0.08)', padding: '4px 12px', borderRadius: '12px', fontSize: '0.88rem', fontWeight: 700, color: '#ffd54f' }}
            >
              Hop {idx + 1}: {step}
            </span>
          ))}
        </div>

        {/* Equation Fill Bar */}
        <div className="equation-fill-bar">
          <span>{cur.start}</span>
          <span>÷</span>
          <span>{cur.step} (leap size)</span>
          <span>=</span>
          <div className={`equation-slot ${solved ? 'filled' : ''}`}>
            {solved ? jumps : '?'}
          </div>
          <span>total hops</span>
        </div>
      </div>

      {/* Station Actions */}
      <div className="station-actions">
        {!solved ? (
          <>
            <button className="btn btn-primary" onClick={handleHop}>
              🦘 Hop Backwards by −{cur.step}!
            </button>
            <button className="btn btn-outline" onClick={handleReset}>
              🔄 Reset to {cur.start}
            </button>
          </>
        ) : (
          <button className="btn btn-green btn-lg anim-bounce-in" onClick={handleNextRound}>
            {round + 1 < CHALLENGES.length ? '🌟 Next Jump Challenge →' : '🏆 Complete Station C!'}
          </button>
        )}
      </div>
    </div>
  );
}
