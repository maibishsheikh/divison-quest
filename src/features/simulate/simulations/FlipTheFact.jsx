// src/features/simulate/simulations/FlipTheFact.jsx
//
// Learning goal: see multiplication and division as INVERSE OPERATIONS.
// Three-phase flow per round:
//   1. KNOW IT   — display the multiplication fact clearly
//   2. FLIP IT   — show the related division sentence with a blank + 4 option buttons
//   3. FAMILY    — reveal all four fact-family members after answering
//
// No number pad, no SVG triangle — just clear text cards and big tap targets.

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';
import { genFactFamily, generateDistractors } from '../../../core/questions/questionBank.js';

const ROUNDS = 3;

// Each round rotates the "which division to ask" pattern:
//   0 → C ÷ A = ?   (solve for quotient, given dividend and divisor)
//   1 → C ÷ B = ?   (commutative: swap roles of A and B)
//   2 → C ÷ ? = A   (solve for divisor — harder)
const PATTERNS = ['quotient_by_A', 'quotient_by_B', 'divisor'];

function genRound(roundIdx) {
  const { divisor: A, quotient: B, dividend: C } = genFactFamily(1);
  const pattern = PATTERNS[roundIdx % PATTERNS.length];

  let question, answer, distractors;
  if (pattern === 'quotient_by_A') {
    question = `${C} ÷ ${A} = ?`;
    answer   = B;
    distractors = generateDistractors(B, 1, 10);
  } else if (pattern === 'quotient_by_B') {
    question = `${C} ÷ ${B} = ?`;
    answer   = A;
    distractors = generateDistractors(A, 1, 10);
  } else {
    question = `${C} ÷ ? = ${B}`;
    answer   = A;
    distractors = generateDistractors(A, 1, 10);
  }

  return { A, B, C, pattern, question, answer, options: distractors };
}

// ── Visual helpers ──────────────────────────────────────────────────────────

function MultFactCard({ A, B, C }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, rgba(74,144,217,0.22), rgba(124,92,191,0.22))',
      border: '2px solid rgba(74,144,217,0.45)',
      borderRadius: 'var(--radius-lg)',
      padding: '18px 20px',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)',
        fontFamily: 'var(--font-display)', fontWeight: 700,
        letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
        ✖️  Multiplication Fact
      </div>
      <div style={{
        fontFamily: 'var(--font-display)', fontWeight: 800,
        fontSize: '2.2rem', letterSpacing: '0.05em', color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
      }}>
        <span style={{ color: '#4A90D9' }}>{A}</span>
        <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '1.4rem' }}>×</span>
        <span style={{ color: '#FF8A50' }}>{B}</span>
        <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '1.4rem' }}>=</span>
        <span style={{ color: 'var(--gold)' }}>{C}</span>
      </div>
      <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)',
        marginTop: 8, fontStyle: 'italic' }}>
        {A} groups of {B} = {C} total
      </div>
    </div>
  );
}

function FactFamilyReveal({ A, B, C, correctSlot }) {
  const facts = [
    { txt: `${A} × ${B} = ${C}`, highlight: false },
    { txt: `${B} × ${A} = ${C}`, highlight: false },
    { txt: `${C} ÷ ${A} = ${B}`, highlight: correctSlot === 'quotient_by_A' || correctSlot === 'divisor' },
    { txt: `${C} ÷ ${B} = ${A}`, highlight: correctSlot === 'quotient_by_B' },
  ];
  return (
    <div style={{
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 'var(--radius-md)',
      padding: '12px 16px',
    }}>
      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)',
        fontFamily: 'var(--font-display)', fontWeight: 700,
        letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
        🧩 Complete Fact Family
      </div>
      {facts.map((f, i) => (
        <div key={i} style={{
          fontFamily: 'var(--font-display)', fontWeight: 700,
          fontSize: '1.05rem', padding: '4px 0',
          color: f.highlight ? 'var(--gold)' : 'rgba(255,255,255,0.75)',
          borderBottom: i < facts.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span>{f.txt}</span>
          {f.highlight && <span style={{ fontSize: '0.85rem' }}>✓</span>}
        </div>
      ))}
    </div>
  );
}

// ── Main component ──────────────────────────────────────────────────────────

export default function FlipTheFact({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [step, setStep]           = useState('know');  // 'know' | 'flip' | 'family'
  const [selected, setSelected]   = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = (idx) => {
    setSetup(genRound(idx));
    setStep('know');
    setSelected(null);
    setConfirmed(false);
  };

  useEffect(() => { newRound(0); }, []);
  if (!setup) return null;

  const isCorrect = selected === setup.answer;

  const handleConfirm = () => {
    if (!selected || confirmed) return;
    setConfirmed(true);
    if (isCorrect) { sounds.correct(); setScore(s => s + 1); } else { sounds.wrong(); }
  };

  const handleNext = () => {
    const next = round + 1;
    if (next >= ROUNDS) { onComplete?.(score); return; }
    setRound(next);
    newRound(next);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: 10 }}>

      {/* ── Round header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between',
        fontSize: '0.76rem', color: 'var(--color-text-muted)',
        fontFamily: 'var(--font-display)', fontWeight: 700, flexShrink: 0 }}>
        <span>Round {round + 1} / {ROUNDS}</span>
        <span>Score: {score} / {round}</span>
      </div>

      {/* ── STEP 1: KNOW IT ── */}
      {step === 'know' && (
        <AnimatePresence mode="wait">
          <motion.div key="know" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ textAlign: 'center', fontFamily: 'var(--font-display)',
              fontWeight: 700, fontSize: '0.88rem', color: 'rgba(255,255,255,0.65)' }}>
              🦊 First, learn this fact:
            </div>
            <MultFactCard A={setup.A} B={setup.B} C={setup.C} />
            <div style={{
              background: 'rgba(255,255,255,0.04)', borderRadius: 'var(--radius-md)',
              padding: '10px 14px', fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)',
              fontFamily: 'var(--font-display)', fontWeight: 600, textAlign: 'center',
            }}>
              Remember: these three numbers ({setup.A}, {setup.B}, {setup.C}) form a fact family!
            </div>
            <Button variant="primary" size="sm" onClick={() => setStep('flip')}
              style={{ width: '100%' }}>
              Got it! Now flip it 🔁
            </Button>
          </motion.div>
        </AnimatePresence>
      )}

      {/* ── STEP 2: FLIP IT ── */}
      {step === 'flip' && (
        <AnimatePresence mode="wait">
          <motion.div key="flip" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>

            {/* Mult fact reference — smaller */}
            <div style={{
              background: 'rgba(74,144,217,0.1)', border: '1px solid rgba(74,144,217,0.25)',
              borderRadius: 'var(--radius-md)', padding: '7px 14px',
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem',
              color: 'rgba(255,255,255,0.55)', textAlign: 'center',
            }}>
              ✖️ You know: {setup.A} × {setup.B} = {setup.C}
            </div>

            {/* Arrow */}
            <div style={{ textAlign: 'center', fontSize: '1.2rem' }}>🔁 Now flip it!</div>

            {/* Division challenge — large */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(255,138,80,0.18), rgba(255,193,7,0.14))',
              border: '2px solid rgba(255,138,80,0.45)',
              borderRadius: 'var(--radius-lg)', padding: '16px 20px', textAlign: 'center',
            }}>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)',
                fontFamily: 'var(--font-display)', fontWeight: 700,
                letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
                ➗  Division Question
              </div>
              <div style={{
                fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2rem',
                color: '#fff', letterSpacing: '0.04em',
              }}>
                {setup.question.replace('?', '?')}
              </div>
            </div>

            {/* Option buttons — large tap targets */}
            <div className="options-grid">
              {setup.options.map(opt => (
                <button
                  key={opt}
                  className={`option-btn${
                    confirmed
                      ? opt === setup.answer ? ' correct' : opt === selected ? ' wrong' : ' disabled'
                      : selected === opt ? ' selected' : ''
                  }`}
                  onClick={() => { if (!confirmed) setSelected(opt); }}
                  disabled={confirmed}
                >
                  {opt}
                </button>
              ))}
            </div>

            {/* Confirm / result */}
            {!confirmed && (
              <Button variant="primary" size="sm" onClick={handleConfirm}
                disabled={!selected} style={{ width: '100%' }}>
                Check ✓
              </Button>
            )}

            {confirmed && (
              <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
                <div style={{
                  padding: '9px 14px', borderRadius: 'var(--radius-md)', marginBottom: 8,
                  background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
                  border: `1.5px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
                  fontFamily: 'var(--font-display)', fontWeight: 700,
                  fontSize: '0.88rem', textAlign: 'center',
                }}>
                  {isCorrect ? `🎉 Correct! ${setup.question.replace('?', setup.answer)}` : `❌ Answer: ${setup.answer}`}
                </div>
                <Button variant="outline" size="sm" onClick={() => setStep('family')}
                  style={{ width: '100%' }}>
                  See full fact family 🧩
                </Button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      )}

      {/* ── STEP 3: FAMILY REVEAL ── */}
      {step === 'family' && (
        <AnimatePresence mode="wait">
          <motion.div key="family" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ textAlign: 'center', fontFamily: 'var(--font-display)',
              fontWeight: 700, fontSize: '0.88rem', color: 'rgba(255,255,255,0.65)' }}>
              🦊 One multiplication fact → four related facts!
            </div>
            <FactFamilyReveal A={setup.A} B={setup.B} C={setup.C} correctSlot={setup.pattern} />
            <Button variant="primary" size="sm" onClick={handleNext} style={{ width: '100%' }}>
              {round + 1 >= ROUNDS ? 'Finish ⭐' : 'Next Round →'}
            </Button>
          </motion.div>
        </AnimatePresence>
      )}

    </div>
  );
}
