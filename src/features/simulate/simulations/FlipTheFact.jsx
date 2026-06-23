// src/features/simulate/simulations/FlipTheFact.jsx
import React, { useState, useEffect } from 'react';
import Button from '../../../components/Button.jsx';
import NumberPad from '../../../components/NumberPad.jsx';
import FactFamilyTriangle from '../../../components/FactFamilyTriangle.jsx';
import { sounds } from '../../../utils/audio.js';
import { genFactFamily } from '../../../core/questions/questionBank.js';

const ROUNDS = 3;
// Rotates through every corner of the triangle across the 3 rounds, so the
// student practices solving for the dividend, the divisor, AND the quotient.
const SLOT_ROTATION = ['dividend', 'divisor', 'quotient'];

function genRound(roundIdx) {
  const { divisor, quotient, dividend } = genFactFamily(1); // kid-friendly numbers for Simulate
  const missing = SLOT_ROTATION[roundIdx % SLOT_ROTATION.length];
  const answer = { dividend, divisor, quotient }[missing];
  return { divisor, quotient, dividend, missing, answer };
}

export default function FlipTheFact({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [value, setValue]         = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = (idx) => { setSetup(genRound(idx)); setValue(''); setConfirmed(false); };
  useEffect(() => { newRound(0); }, []);
  if (!setup) return null;

  const isCorrect = Number(value) === setup.answer;

  const handleSubmit = () => {
    if (!value || confirmed) return;
    setConfirmed(true);
    if (isCorrect) { sounds.correct(); setScore((s) => s + 1); } else { sounds.wrong(); }
  };
  const handleNext = () => {
    const next = round + 1;
    if (next >= ROUNDS) { onComplete?.(score); return; }
    setRound(next); newRound(next);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0 }}>

      {/* ── Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6,
        fontSize: '0.78rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        <span>Round {round + 1} / {ROUNDS}</span>
        <span>Score: {score}/{round}</span>
      </div>

      <p className="sim-instruction">
        Fill in the missing {setup.missing}!
      </p>

      {/* ── Fact family triangle ── */}
      <FactFamilyTriangle
        dividend={setup.missing === 'dividend' ? (value || null) : setup.dividend}
        divisor={setup.missing === 'divisor' ? (value || null) : setup.divisor}
        quotient={setup.missing === 'quotient' ? (value || null) : setup.quotient}
        missing={value ? 'none' : setup.missing}
        animated
      />

      {/* ── Number pad (hidden after confirm) ── */}
      {!confirmed && <NumberPad value={value} onChange={setValue} onSubmit={handleSubmit} />}

      {/* ── Action — always at bottom ── */}
      <div style={{ marginTop: 'auto', paddingTop: 8, flexShrink: 0 }}>
        {!confirmed ? (
          <Button variant="primary" size="sm" onClick={handleSubmit} disabled={!value} style={{ width: '100%' }}>
            Check Answer ✓
          </Button>
        ) : (
          <>
            <div style={{
              padding: '8px 14px', borderRadius: 'var(--radius-md)', marginBottom: 8,
              background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
              border: `1px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem', textAlign: 'center',
            }}>
              {isCorrect
                ? `🎉 Correct! ${setup.divisor} × ${setup.quotient} = ${setup.dividend}`
                : `❌ Answer: ${setup.answer} (${setup.divisor} × ${setup.quotient} = ${setup.dividend})`}
            </div>
            <Button variant="primary" size="sm" onClick={handleNext} style={{ width: '100%' }}>
              {round + 1 >= ROUNDS ? 'Finish ⭐' : 'Next Round →'}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
