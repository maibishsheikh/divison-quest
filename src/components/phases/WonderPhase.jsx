// src/components/phases/WonderPhase.jsx
import React, { useEffect } from 'react';
import './WonderPhase.css';
import Mascot from '../shared/Mascot.jsx';
import { useAudio } from '../../hooks/useAudio.js';
import { wonderNarration } from '../../utils/narration.js';

const PARTICLES = ['➗', '✖️', '🥭', '🍎', '🍪', '🧁', '⭐', '🏆', '🎯', '💡', '🦊', '✨'];

export default function WonderPhase({ state, dispatch }) {
  const { narrate, stopAll } = useAudio(state?.audioEnabled ?? true);

  useEffect(() => {
    const segs = wonderNarration();
    narrate(segs);
    return () => stopAll();
  }, [narrate, stopAll]);

  function handleInvestigate() {
    stopAll();
    dispatch({ type: 'COMPLETE_PHASE', payload: 'wonder' });
    dispatch({ type: 'SET_PHASE', payload: 'story' });
  }

  return (
    <div className="wonder-wrap">
      {/* Floating particles */}
      <div className="wonder-particles" aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="wonder-particle"
            style={{
              left: `${5 + (i * 8.8) % 90}%`,
              top: `${5 + (i * 7.5) % 80}%`,
              animationDelay: `${i * 0.55}s`,
              fontSize: `${1.1 + (i % 3) * 0.4}rem`,
            }}
          >
            {p}
          </span>
        ))}
      </div>

      <div className="wonder-content anim-slide-up">
        {/* Main hook card */}
        <div className="wonder-card glass-card">
          <div className="wonder-stadium-icon" aria-hidden="true">➗</div>
          <h1 className="wonder-title headline">The Big Division Mystery!</h1>

          <div className="wonder-number-display">
            <span className="number-display wonder-num">12 Mangoes ➔ 3 Equal Rows ➔ How Many in Each?</span>
          </div>

          <div className="wonder-question-card">
            <p className="body-text wonder-q">
              If Max has <strong className="wonder-em">12 juicy mangoes</strong> at his fruit stand…
            </p>
            <p className="body-text wonder-q">
              And he arranges them neatly into <strong className="wonder-em">3 equal rows</strong>, how can multiplication facts help us find the <span className="wonder-highlight">exact number in each row</span> without counting one by one?
            </p>
          </div>

          {/* Mascot */}
          <div className="wonder-mascot-row">
            <Mascot mood="curious" message="Let's investigate how equal sharing and fact families work!" size="sm" />
          </div>

          <button className="btn btn-primary btn-lg wonder-cta" onClick={handleInvestigate}>
            Start Investigation 🔍
          </button>
        </div>
      </div>
    </div>
  );
}
