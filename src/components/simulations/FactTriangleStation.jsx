// src/components/simulations/FactTriangleStation.jsx
import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';

const CHALLENGES = [
  { top: 12, left: 3, right: 4, missing: 'top', choices: [10, 12, 14, 15] },
  { top: 20, left: 4, right: 5, missing: 'right', choices: [3, 4, 5, 6] },
  { top: 18, left: 2, right: 9, missing: 'left', choices: [2, 3, 4, 6] },
];

export default function FactTriangleStation({ onComplete, audioEnabled }) {
  const { sounds } = useAudio(audioEnabled);
  const [round, setRound] = useState(0);
  const [selected, setSelected] = useState(null);
  const [solved, setSolved] = useState(false);

  const cur = CHALLENGES[round] || CHALLENGES[0];
  const targetVal = cur[cur.missing];

  function handleSelect(val) {
    if (solved) return;
    setSelected(val);
    if (val === targetVal) {
      sounds.correct();
      setSolved(true);
    } else {
      sounds.wrong();
    }
  }

  function handleNextRound() {
    if (round + 1 >= CHALLENGES.length) {
      sounds.badge();
      onComplete?.();
    } else {
      const nextR = round + 1;
      setRound(nextR);
      setSelected(null);
      setSolved(false);
    }
  }

  return (
    <div className="station-container">
      {/* Instruction Bar */}
      <div className="station-instruction-bar">
        <span className="station-instruction-text">
          🔺 Find the missing number in the Fact Family Triangle!
        </span>
        <span className="station-round-badge">
          Round {round + 1} / {CHALLENGES.length}
        </span>
      </div>

      {/* Interactive Triangle Board */}
      <div className="station-interactive-board">
        <div className="triangle-board">
          <svg className="triangle-svg" viewBox="0 0 240 200">
            <polygon
              points="120,30 36,170 204,170"
              fill="rgba(124, 77, 255, 0.12)"
              stroke="rgba(245, 158, 11, 0.5)"
              strokeWidth="3"
            />
            {/* Center Multiply Sign */}
            <text x="120" y="145" fill="#f59e0b" fontSize="24" fontWeight="bold" textAnchor="middle">×</text>
            <text x="75" y="95" fill="#60a5fa" fontSize="20" fontWeight="bold" textAnchor="middle">÷</text>
            <text x="165" y="95" fill="#60a5fa" fontSize="20" fontWeight="bold" textAnchor="middle">÷</text>
          </svg>

          {/* Top Node (Dividend) */}
          <div className={`triangle-node triangle-top ${cur.missing === 'top' && !solved ? 'mystery' : ''}`}>
            {cur.missing === 'top' ? (solved ? cur.top : '?') : cur.top}
          </div>

          {/* Left Node (Divisor) */}
          <div className={`triangle-node triangle-left ${cur.missing === 'left' && !solved ? 'mystery' : ''}`}>
            {cur.missing === 'left' ? (solved ? cur.left : '?') : cur.left}
          </div>

          {/* Right Node (Quotient) */}
          <div className={`triangle-node triangle-right ${cur.missing === 'right' && !solved ? 'mystery' : ''}`}>
            {cur.missing === 'right' ? (solved ? cur.right : '?') : cur.right}
          </div>
        </div>

        {/* Unlocked Division Facts */}
        {solved && (
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }} className="anim-slide-up">
            <span style={{ background: 'rgba(34, 197, 94, 0.2)', border: '1px solid #22c55e', padding: '6px 14px', borderRadius: '12px', fontWeight: 800 }}>
              {cur.top} ÷ {cur.left} = {cur.right}
            </span>
            <span style={{ background: 'rgba(34, 197, 94, 0.2)', border: '1px solid #22c55e', padding: '6px 14px', borderRadius: '12px', fontWeight: 800 }}>
              {cur.top} ÷ {cur.right} = {cur.left}
            </span>
          </div>
        )}

        {/* Choice Buttons */}
        {!solved && (
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', width: '100%', maxWidth: '360px' }}>
            {cur.choices.map((val) => (
              <button
                key={val}
                className={`option-btn ${selected === val ? (val === targetVal ? 'correct' : 'wrong') : ''}`}
                onClick={() => handleSelect(val)}
                style={{ minHeight: '48px', flex: 1 }}
              >
                {val}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Station Actions */}
      <div className="station-actions">
        {solved && (
          <button className="btn btn-green btn-lg anim-bounce-in" onClick={handleNextRound}>
            {round + 1 < CHALLENGES.length ? '🌟 Next Triangle Challenge →' : '🏆 Complete Station D!'}
          </button>
        )}
      </div>
    </div>
  );
}
