// src/features/simulate/simulations/SplitAndShare.jsx
import React, { useState, useEffect } from 'react';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';
import { genFactFamily, contexts, pick, randInt } from '../../../core/questions/questionBank.js';

const ROUNDS = 3;

function genOptions(quotient) {
  const opts = new Set([quotient]);
  for (const off of [1, 2, -1, -2, 3, -3]) {
    if (opts.size >= 4) break;
    const c = quotient + off;
    if (c > 0 && c <= 10) opts.add(c);
  }
  while (opts.size < 4) opts.add(randInt(1, 10));
  return [...opts].sort(() => Math.random() - 0.5);
}

function genRound() {
  const { divisor, quotient, dividend } = genFactFamily(1); // keeps the tap-to-deal count kid-friendly
  const c = pick(contexts);
  return { divisor, quotient, dividend, context: c };
}

export default function SplitAndShare({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [baskets, setBaskets]     = useState([]); // count currently in each basket
  const [remaining, setRemaining] = useState(0);
  const [options, setOptions]     = useState([]);
  const [selected, setSelected]   = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = () => {
    const s = genRound();
    setSetup(s);
    setBaskets(Array(s.divisor).fill(0));
    setRemaining(s.dividend);
    setOptions(genOptions(s.quotient));
    setSelected(null);
    setConfirmed(false);
  };
  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const allDealt = remaining === 0;
  const isCorrect = selected === setup.quotient;

  // Deal the next single object into the basket with the fewest items (round-robin)
  const dealOne = () => {
    if (remaining <= 0) return;
    sounds.click();
    setBaskets((prev) => {
      const next = [...prev];
      const minCount = Math.min(...next);
      const targetIdx = next.findIndex((n) => n === minCount);
      next[targetIdx] += 1;
      return next;
    });
    setRemaining((r) => r - 1);
  };

  const dealAll = () => {
    if (remaining <= 0) return;
    sounds.click();
    const per = setup.quotient;
    setBaskets(Array(setup.divisor).fill(per));
    setRemaining(0);
  };

  const handleConfirm = () => {
    if (!selected || confirmed) return;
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

      {/* ── Instruction ── */}
      <p className="sim-instruction">
        {allDealt
          ? 'How many ended up in each basket?'
          : `Deal ${setup.dividend} ${setup.context.obj} equally into ${setup.divisor} ${setup.context.container}! ${remaining} left.`}
      </p>

      {/* ── Baskets ── */}
      <div className="basket-row">
        {baskets.map((count, i) => (
          <div key={i} className={`basket-item${count > 0 ? ' filled' : ''}`}>
            <div className="basket-icon">{setup.context.emoji}</div>
            <div className="basket-count">{count}</div>
          </div>
        ))}
      </div>

      {/* ── Deal controls (hidden once everything is dealt) ── */}
      {!allDealt && (
        <div style={{ display: 'flex', gap: 8, marginTop: 10, flexShrink: 0 }}>
          <Button variant="primary" size="sm" onClick={dealOne} style={{ flex: 1 }}>
            Deal One {setup.context.emoji}
          </Button>
          <Button variant="outline" size="sm" onClick={dealAll} style={{ flex: 1 }}>
            Deal All →
          </Button>
        </div>
      )}

      {/* ── Post-deal content ── */}
      {allDealt && (
        <div className="options-grid">
          {options.map((opt) => {
            let cls = 'option-btn';
            if (confirmed) {
              if (opt === setup.quotient) cls += ' correct';
              else if (opt === selected) cls += ' wrong';
              else cls += ' disabled';
            } else if (selected === opt) cls += ' selected';
            return (
              <button key={opt} className={cls} onClick={() => !confirmed && setSelected(opt)} disabled={confirmed}>
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {/* ── Action area — always sticks to bottom ── */}
      <div style={{ marginTop: 'auto', paddingTop: 8, flexShrink: 0 }}>
        {allDealt && !confirmed && (
          <Button variant="primary" size="sm" onClick={handleConfirm} disabled={!selected} style={{ width: '100%' }}>
            Check Answer ✓
          </Button>
        )}
        {confirmed && (
          <>
            <div style={{
              padding: '8px 14px', borderRadius: 'var(--radius-md)', marginBottom: 8,
              background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
              border: `1px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem', textAlign: 'center',
            }}>
              {isCorrect
                ? `🎉 Correct! ${setup.divisor} × ${setup.quotient} = ${setup.dividend} ✓`
                : `❌ Answer: ${setup.quotient} (check: ${setup.divisor} × ${setup.quotient} = ${setup.dividend})`}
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
