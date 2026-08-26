// src/components/simulations/ArrayBoxPackerStation.jsx
import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';

const CHALLENGES = [
  { total: 15, rows: 3, item: '🍫', name: 'Chocolates' },
  { total: 16, rows: 4, item: '🍎', name: 'Apples' },
  { total: 20, rows: 5, item: '⭐', name: 'Stickers' },
];

export default function ArrayBoxPackerStation({ onComplete, audioEnabled }) {
  const { sounds } = useAudio(audioEnabled);
  const [round, setRound] = useState(0);
  const [packedCols, setPackedCols] = useState(0);
  const [solved, setSolved] = useState(false);

  const cur = CHALLENGES[round] || CHALLENGES[0];
  const targetCols = cur.total / cur.rows;

  function handleAddColumn() {
    if (packedCols >= targetCols) return;
    sounds.click();
    const nextCols = packedCols + 1;
    setPackedCols(nextCols);

    if (nextCols === targetCols) {
      sounds.correct();
      setSolved(true);
    }
  }

  function handleRemoveColumn() {
    if (packedCols <= 0 || solved) return;
    sounds.click();
    setPackedCols(packedCols - 1);
  }

  function handleNextRound() {
    if (round + 1 >= CHALLENGES.length) {
      sounds.badge();
      onComplete?.();
    } else {
      const nextR = round + 1;
      setRound(nextR);
      setPackedCols(0);
      setSolved(false);
    }
  }

  const packedTotal = cur.rows * packedCols;

  return (
    <div className="station-container">
      {/* Instruction Bar */}
      <div className="station-instruction-bar">
        <span className="station-instruction-text">
          📦 Pack {cur.total} {cur.name} into {cur.rows} equal rows. How many columns?
        </span>
        <span className="station-round-badge">
          Round {round + 1} / {CHALLENGES.length}
        </span>
      </div>

      {/* Interactive Array Board */}
      <div className="station-interactive-board">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {/* Visual Array Grid */}
          <div
            className="array-grid-box"
            style={{
              gridTemplateRows: `repeat(${cur.rows}, 44px)`,
              gridTemplateColumns: `repeat(${Math.max(targetCols, packedCols, 4)}, 44px)`,
            }}
          >
            {Array.from({ length: cur.rows }).map((_, r) =>
              Array.from({ length: Math.max(targetCols, packedCols, 4) }).map((_, c) => {
                const isPacked = c < packedCols;
                return (
                  <div
                    key={`${r}-${c}`}
                    className={`array-cell ${isPacked ? 'packed' : ''}`}
                    onClick={handleAddColumn}
                    title={isPacked ? 'Packed' : 'Click to add column'}
                  >
                    {isPacked ? cur.item : ''}
                  </div>
                );
              })
            )}
          </div>

          {/* Array Metrics HUD */}
          <div style={{ textAlign: 'left', background: 'rgba(255,255,255,0.06)', padding: '12px 18px', borderRadius: '14px' }}>
            <p style={{ margin: '4px 0', fontWeight: 800 }}>Rows: <span style={{ color: '#ffd54f' }}>{cur.rows}</span></p>
            <p style={{ margin: '4px 0', fontWeight: 800 }}>Columns: <span style={{ color: '#60a5fa' }}>{packedCols} / {targetCols}</span></p>
            <p style={{ margin: '4px 0', fontWeight: 800 }}>Packed: <span style={{ color: '#4ade80' }}>{packedTotal} / {cur.total}</span></p>
          </div>
        </div>

        {/* Equation Fill Bar */}
        <div className="equation-fill-bar">
          <span>{cur.total}</span>
          <span>÷</span>
          <span>{cur.rows} rows</span>
          <span>=</span>
          <div className={`equation-slot ${solved ? 'filled' : ''}`}>
            {solved ? targetCols : '?'}
          </div>
          <span>columns</span>
        </div>
      </div>

      {/* Station Actions */}
      <div className="station-actions">
        {!solved ? (
          <>
            <button className="btn btn-primary" onClick={handleAddColumn} disabled={packedCols >= targetCols}>
              ➕ Add Column of {cur.rows}
            </button>
            <button className="btn btn-outline" onClick={handleRemoveColumn} disabled={packedCols <= 0}>
              ➖ Remove Column
            </button>
          </>
        ) : (
          <button className="btn btn-green btn-lg anim-bounce-in" onClick={handleNextRound}>
            {round + 1 < CHALLENGES.length ? '🌟 Next Array Challenge →' : '🏆 Complete Station B!'}
          </button>
        )}
      </div>
    </div>
  );
}
