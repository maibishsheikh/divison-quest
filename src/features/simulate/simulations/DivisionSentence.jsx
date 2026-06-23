// src/features/simulate/simulations/DivisionSentence.jsx
import React, { useState, useEffect } from 'react';
import Button from '../../../components/Button.jsx';
import NumberPad from '../../../components/NumberPad.jsx';
import { sounds } from '../../../utils/audio.js';
import { genFactFamily, pick } from '../../../core/questions/questionBank.js';

const ROUNDS = 3;
const SLOTS = ['dividend', 'divisor', 'quotient'];

function genRound() {
  const { divisor, quotient, dividend } = genFactFamily(1); // kid-friendly numbers for Simulate
  const missing = pick(SLOTS);
  const answer = { dividend, divisor, quotient }[missing];
  return { divisor, quotient, dividend, missing, answer };
}

export default function DivisionSentence({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [value, setValue]         = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = () => { setSetup(genRound()); setValue(''); setConfirmed(false); };
  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const isCorrect = Number(value) === setup.answer;
  const { divisor, quotient, dividend, missing } = setup;

  const handleSubmit = () => {
    if (!value || confirmed) return;
    setConfirmed(true);
    if (isCorrect) { sounds.correct(); setScore((s) => s + 1); } else { sounds.wrong(); }
  };
  const handleNext = () => {
    const next = round + 1;
    if (next >= ROUNDS) { onComplete?.(score); return; }
    setRound(next); newRound();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0 }}>

      {/* ── Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6,
        fontSize: '0.78rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        <span>Round {round + 1} / {ROUNDS}</span>
        <span>Score: {score}/{round}</span>
      </div>

      <p className="sim-instruction">Fill in the blank!</p>

      {/* ── Hint line — nudges toward the related multiplication sentence
           BEFORE the student answers (always visible, not hint-gated) ── */}
      <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginBottom: 8, textAlign: 'center' }}>
        💡 Think: {missing === 'dividend' && `${divisor} × ${quotient} = ?`}
        {missing === 'divisor' && `? × ${quotient} = ${dividend}`}
        {missing === 'quotient' && `${divisor} × ? = ${dividend}`}
      </p>

      {/* ── Division sentence ── */}
      <div className="number-sentence">
        <span className="ns-num">{missing === 'dividend' ? (value || '?') : dividend}</span>
        <span className="ns-op">÷</span>
        <span className="ns-num">{missing === 'divisor' ? (value || '?') : divisor}</span>
        <span className="ns-op">=</span>
        <span className="ns-blank">{missing === 'quotient' ? (value || '?') : quotient}</span>
      </div>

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
              {isCorrect ? '🎉 Correct! You flipped the fact!' : `❌ Answer: ${setup.answer}`}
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
