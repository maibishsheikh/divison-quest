// src/components/simulations/EqualSharingStation.jsx
import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';

const CHALLENGES = [
  { total: 12, plates: 3, item: '🍪', name: 'Cookies' },
  { total: 10, plates: 2, item: '🧁', name: 'Cupcakes' },
  { total: 15, plates: 5, item: '🍓', name: 'Strawberries' },
];

export default function EqualSharingStation({ onComplete, audioEnabled }) {
  const { sounds } = useAudio(audioEnabled);
  const [round, setRound] = useState(0);
  const [plateCounts, setPlateCounts] = useState([0, 0, 0]);
  const [remaining, setRemaining] = useState(12);
  const [solved, setSolved] = useState(false);

  const cur = CHALLENGES[round] || CHALLENGES[0];
  const targetPerPlate = cur.total / cur.plates;

  function handleReset() {
    sounds.click();
    setPlateCounts(Array(cur.plates).fill(0));
    setRemaining(cur.total);
    setSolved(false);
  }

  function handleDealOneRound() {
    if (remaining < cur.plates) return;
    sounds.click();
    setPlateCounts(prev => prev.map(c => c + 1));
    const nextRem = remaining - cur.plates;
    setRemaining(nextRem);

    if (nextRem === 0) {
      sounds.correct();
      setSolved(true);
    }
  }

  function handleAddCustom(plateIdx) {
    if (remaining <= 0) return;
    sounds.click();
    const nextCounts = [...plateCounts];
    nextCounts[plateIdx] += 1;
    setPlateCounts(nextCounts);
    const nextRem = remaining - 1;
    setRemaining(nextRem);

    if (nextRem === 0) {
      const isFair = nextCounts.every(c => c === targetPerPlate);
      if (isFair) {
        sounds.correct();
        setSolved(true);
      } else {
        sounds.wrong();
      }
    }
  }

  function handleNextRound() {
    if (round + 1 >= CHALLENGES.length) {
      sounds.badge();
      onComplete?.();
    } else {
      const nextR = round + 1;
      const nextChallenge = CHALLENGES[nextR];
      setRound(nextR);
      setPlateCounts(Array(nextChallenge.plates).fill(0));
      setRemaining(nextChallenge.total);
      setSolved(false);
    }
  }

  return (
    <div className="station-container">
      {/* Instruction Bar */}
      <div className="station-instruction-bar">
        <span className="station-instruction-text">
          🧺 Share {cur.total} {cur.name} equally into {cur.plates} plates!
        </span>
        <span className="station-round-badge">
          Round {round + 1} / {CHALLENGES.length}
        </span>
      </div>

      {/* Interactive Board */}
      <div className="station-interactive-board">
        {/* Tray of Remaining Items */}
        <div className="cookies-tray">
          <span style={{ fontWeight: 800, color: '#fcd34d' }}>
            Remaining in Tray ({remaining}):
          </span>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {Array.from({ length: remaining }).map((_, i) => (
              <span key={i} className="cookie-token" onClick={handleDealOneRound} title="Click to deal 1 to each plate">
                {cur.item}
              </span>
            ))}
            {remaining === 0 && (
              <span style={{ color: '#22c55e', fontWeight: 800 }}>✨ All items distributed!</span>
            )}
          </div>
        </div>

        {/* Plates */}
        <div className="plates-row">
          {plateCounts.map((count, idx) => (
            <div
              key={idx}
              className="sharing-plate"
              onClick={() => handleAddCustom(idx)}
              style={{ cursor: remaining > 0 ? 'pointer' : 'default' }}
              title="Click to place item on this plate"
            >
              <div className="plate-items-grid">
                {Array.from({ length: count }).map((_, i) => (
                  <span key={i} className="plate-item-emoji">{cur.item}</span>
                ))}
              </div>
              <span className="plate-count-badge">Plate {idx + 1}: {count}</span>
            </div>
          ))}
        </div>

        {/* Division Equation Result */}
        <div className="equation-fill-bar">
          <span>{cur.total}</span>
          <span>÷</span>
          <span>{cur.plates}</span>
          <span>=</span>
          <div className={`equation-slot ${solved ? 'filled' : ''}`}>
            {solved ? targetPerPlate : '?'}
          </div>
        </div>
      </div>

      {/* Station Actions — Reset button stays visible throughout the entire game */}
      <div className="station-actions">
        {remaining > 0 && (
          <button className="btn btn-primary" onClick={handleDealOneRound}>
            ✨ Deal 1 to Each Plate
          </button>
        )}

        {/* Persistent Reset Button */}
        <button
          className="btn btn-outline"
          onClick={handleReset}
          title="Reset this round and try again"
        >
          🔄 Reset Round
        </button>

        {solved && (
          <button className="btn btn-green btn-lg anim-bounce-in" onClick={handleNextRound}>
            {round + 1 < CHALLENGES.length ? '🌟 Next Challenge →' : '🏆 Complete Station A!'}
          </button>
        )}
      </div>
    </div>
  );
}
