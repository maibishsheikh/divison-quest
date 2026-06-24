// src/features/simulate/simulations/SplitAndShare.jsx
//
// Learning goal: experience division as EQUAL SHARING.
// Students watch items move one-by-one from a pool into baskets (round-robin),
// see all baskets fill to the same count, then identify the division sentence.
//
// Key visual: emoji items appear inside each basket as they are dealt so the
// student can literally count the equal groups before selecting the answer.

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';
import { randInt, generateDistractors } from '../../../core/questions/questionBank.js';

const TABLES_SMALL = [2, 3, 4]; // keeps basket count manageable for visual
const ROUNDS = 3;

// Context objects: item emoji + container emoji + labels
const CONTEXTS = [
  { item: '🥭', container: '🧺', itemName: 'mangoes',  boxName: 'baskets'  },
  { item: '🍎', container: '🎁', itemName: 'apples',   boxName: 'boxes'    },
  { item: '🍪', container: '🍽️', itemName: 'cookies',  boxName: 'plates'   },
  { item: '⭐', container: '📦', itemName: 'stickers', boxName: 'packets'  },
  { item: '🥚', container: '🥡', itemName: 'eggs',     boxName: 'trays'    },
];

function genRound() {
  const divisor  = TABLES_SMALL[randInt(0, TABLES_SMALL.length - 1)];
  const quotient = randInt(2, 4);          // max 4 per basket → max 12 items total
  const dividend = divisor * quotient;
  return { divisor, quotient, dividend };
}

export default function SplitAndShare({ onComplete }) {
  const [round, setRound]           = useState(0);
  const [setup, setSetup]           = useState(null);
  const [ctx, setCtx]               = useState(null);
  const [poolLeft, setPoolLeft]     = useState(0);
  const [baskets, setBaskets]       = useState([]);   // array of emoji-string arrays
  const [nextTarget, setNextTarget] = useState(0);    // round-robin pointer
  const [phase, setPhase]           = useState('dealing'); // 'dealing' | 'answering'
  const [selected, setSelected]     = useState(null);
  const [confirmed, setConfirmed]   = useState(false);
  const [options, setOptions]       = useState([]);
  const [score, setScore]           = useState(0);
  const intervalRef = useRef(null);

  const stopAuto = () => {
    if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
  };

  const startNewRound = (idx) => {
    stopAuto();
    const s = genRound();
    const c = CONTEXTS[idx % CONTEXTS.length];
    setSetup(s);
    setCtx(c);
    setPoolLeft(s.dividend);
    setBaskets(Array.from({ length: s.divisor }, () => []));
    setNextTarget(0);
    setPhase('dealing');
    setSelected(null);
    setConfirmed(false);
    setOptions(generateDistractors(s.quotient, 1, 10));
  };

  useEffect(() => {
    startNewRound(0);
    return stopAuto;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!setup || !ctx) return null;

  const allDealt  = phase === 'answering';
  const isCorrect = selected === setup.quotient;

  // Deal one item into the next basket (round-robin)
  const dealOne = () => {
    if (poolLeft <= 0) return;
    sounds.click();
    const target = nextTarget;
    setBaskets(prev => {
      const next = prev.map(b => [...b]);
      next[target].push(ctx.item);
      return next;
    });
    const newNext = (target + 1) % setup.divisor;
    setNextTarget(newNext);
    const newPool = poolLeft - 1;
    setPoolLeft(newPool);
    if (newPool === 0) setPhase('answering');
  };

  // Auto-deal all remaining at speed
  const dealAll = () => {
    if (poolLeft <= 0 || intervalRef.current) return;
    let localPool    = poolLeft;
    let localTarget  = nextTarget;
    let localBaskets = baskets.map(b => [...b]);

    intervalRef.current = setInterval(() => {
      if (localPool <= 0) { stopAuto(); setPhase('answering'); return; }
      sounds.click();
      localBaskets = localBaskets.map(b => [...b]);
      localBaskets[localTarget].push(ctx.item);
      localTarget = (localTarget + 1) % setup.divisor;
      localPool--;
      // batch state updates
      setBaskets(localBaskets.map(b => [...b]));
      setNextTarget(localTarget);
      setPoolLeft(localPool);
      if (localPool === 0) { stopAuto(); setPhase('answering'); }
    }, 150);
  };

  const handleConfirm = () => {
    if (!selected || confirmed) return;
    setConfirmed(true);
    if (isCorrect) { sounds.correct(); setScore(s => s + 1); } else { sounds.wrong(); }
  };

  const handleNext = () => {
    const next = round + 1;
    if (next >= ROUNDS) { onComplete?.(score); return; }
    setRound(next);
    startNewRound(next);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: 8 }}>

      {/* Round header */}
      <div style={{ display: 'flex', justifyContent: 'space-between',
        fontSize: '0.76rem', color: 'var(--color-text-muted)',
        fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        <span>Round {round + 1} / {ROUNDS}</span>
        <span>Score: {score} / {round}</span>
      </div>

      {/* Instruction banner */}
      <div style={{
        background: 'rgba(124,92,191,0.14)', border: '1px solid rgba(124,92,191,0.3)',
        borderRadius: 'var(--radius-md)', padding: '8px 14px',
        fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem',
        textAlign: 'center',
      }}>
        {allDealt
          ? `✅ Done! Each basket got the same amount!`
          : `Share ${setup.dividend} ${ctx.itemName} equally into ${setup.divisor} ${ctx.boxName}!`}
      </div>

      {/* Pool (hidden once all dealt) */}
      {!allDealt && (
        <div style={{
          background: 'rgba(255,255,255,0.04)', borderRadius: 'var(--radius-md)',
          padding: '10px 12px', minHeight: 56,
        }}>
          <div style={{ fontSize: '0.68rem', color: 'var(--color-text-muted)',
            fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 4 }}>
            📦 Pool — {poolLeft} left
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
            {Array.from({ length: poolLeft }).map((_, i) => (
              <motion.span key={i} initial={{ scale: 0.7 }} animate={{ scale: 1 }}
                exit={{ scale: 0.4, opacity: 0 }} style={{ fontSize: '1.25rem' }}>
                {ctx.item}
              </motion.span>
            ))}
          </div>
        </div>
      )}

      {/* Division sentence shown when all dealt */}
      {allDealt && (
        <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'rgba(255,193,7,0.10)', border: '1.5px solid rgba(255,193,7,0.35)',
            borderRadius: 'var(--radius-md)', padding: '9px 12px',
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: '1.1rem', textAlign: 'center',
          }}>
          {setup.dividend} ÷ {setup.divisor} = ?&nbsp;&nbsp;
          <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>
            Count the items in each basket!
          </span>
        </motion.div>
      )}

      {/* Baskets — items shown as emoji inside each container */}
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        {baskets.map((items, i) => (
          <motion.div key={i}
            animate={nextTarget === i && !allDealt ? { scale: [1, 1.07, 1] } : { scale: 1 }}
            transition={{ duration: 0.18 }}
            style={{
              flex: 1,
              background: nextTarget === i && !allDealt
                ? 'rgba(255,193,7,0.14)' : 'rgba(255,255,255,0.04)',
              border: `2px solid ${nextTarget === i && !allDealt
                ? 'rgba(255,193,7,0.5)' : 'rgba(255,255,255,0.1)'}`,
              borderRadius: 'var(--radius-md)',
              padding: '8px 4px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
              minHeight: 90,
            }}>
            <span style={{ fontSize: '1.5rem', lineHeight: 1 }}>{ctx.container}</span>
            {/* Mini emoji items inside the basket */}
            <div style={{ display: 'flex', flexWrap: 'wrap',
              justifyContent: 'center', gap: 2, flex: 1 }}>
              <AnimatePresence>
                {items.map((emoji, j) => (
                  <motion.span key={j}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                    style={{ fontSize: '0.95rem' }}>
                    {emoji}
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
            {items.length > 0 && (
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800,
                fontSize: '1.1rem', color: 'var(--gold)' }}>
                {items.length}
              </span>
            )}
            <span style={{ fontSize: '0.6rem', color: 'var(--color-text-muted)',
              fontFamily: 'var(--font-display)', fontWeight: 700 }}>
              {ctx.boxName.slice(0, -1)} {i + 1}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Deal buttons */}
      {!allDealt && (
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="primary" size="sm" onClick={dealOne}
            disabled={poolLeft === 0} style={{ flex: 1 }}>
            Deal One {ctx.item}
          </Button>
          <Button variant="outline" size="sm" onClick={dealAll}
            disabled={poolLeft === 0 || !!intervalRef.current} style={{ flex: 1 }}>
            Deal All →
          </Button>
        </div>
      )}

      {/* Options (shown after all dealt) */}
      {allDealt && !confirmed && (
        <>
          <p style={{ textAlign: 'center', fontFamily: 'var(--font-display)',
            fontWeight: 700, fontSize: '0.86rem', margin: '2px 0' }}>
            How many {ctx.itemName} in each {ctx.boxName.slice(0, -1)}?
          </p>
          <div className="options-grid">
            {options.map(opt => (
              <button key={opt}
                className={`option-btn${selected === opt ? ' selected' : ''}`}
                onClick={() => setSelected(opt)}>
                {opt}
              </button>
            ))}
          </div>
          <Button variant="primary" size="sm" onClick={handleConfirm}
            disabled={!selected} style={{ width: '100%' }}>
            Confirm ✓
          </Button>
        </>
      )}

      {/* Result */}
      {confirmed && (
        <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{
            padding: '10px 14px', borderRadius: 'var(--radius-md)', marginBottom: 8,
            background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
            border: `1.5px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
            fontFamily: 'var(--font-display)', fontWeight: 700,
            fontSize: '0.88rem', textAlign: 'center',
          }}>
            {isCorrect
              ? `🎉 ${setup.dividend} ÷ ${setup.divisor} = ${setup.quotient}  →  check: ${setup.divisor} × ${setup.quotient} = ${setup.dividend} ✓`
              : `❌ It's ${setup.quotient}! Count the ${ctx.itemName} in each ${ctx.boxName.slice(0,-1)} — they all show ${setup.quotient}.`}
          </div>
          <Button variant="primary" size="sm" onClick={handleNext} style={{ width: '100%' }}>
            {round + 1 >= ROUNDS ? 'Finish ⭐' : 'Next Round →'}
          </Button>
        </motion.div>
      )}

    </div>
  );
}
