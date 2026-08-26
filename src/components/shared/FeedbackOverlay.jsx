// src/components/shared/FeedbackOverlay.jsx
import React from 'react';
import './FeedbackOverlay.css';

export default function FeedbackOverlay({ isCorrect, explanation, onContinue }) {
  return (
    <div className="feedback-backdrop" onClick={onContinue}>
      <div
        className={`feedback-card glass-card ${isCorrect ? 'feedback-correct anim-bounce-in' : 'feedback-incorrect anim-shake'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="feedback-icon-circle">
          {isCorrect ? '🎉' : '💡'}
        </div>

        <h3 className="feedback-title">
          {isCorrect ? 'Correct! Fantastic Work!' : 'Not Quite! Here is Why:'}
        </h3>

        {explanation && (
          <p className="feedback-explanation">
            {explanation}
          </p>
        )}

        <button
          className={`btn ${isCorrect ? 'btn-green' : 'btn-primary'} feedback-cta`}
          onClick={onContinue}
          autoFocus
        >
          {isCorrect ? 'Next Question →' : 'Got it, Continue →'}
        </button>
      </div>
    </div>
  );
}
