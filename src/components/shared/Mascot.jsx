// src/components/shared/Mascot.jsx
import React from 'react';
import './Mascot.css';

export default function Mascot({ mood = 'happy', message, size = 'md' }) {
  const getEmoji = () => {
    switch (mood) {
      case 'curious':     return '🦊';
      case 'excited':     return '🎉';
      case 'thinking':    return '🤔';
      case 'celebrating': return '👑';
      default:            return '🦊';
    }
  };

  return (
    <div className={`mascot-row mascot-size-${size}`}>
      <div className="mascot-circle-frame">
        <span className="mascot-face" role="img" aria-label="Flip the Fox">{getEmoji()}</span>
      </div>
      {message && (
        <div className="mascot-bubble">
          <p className="mascot-text">{message}</p>
        </div>
      )}
    </div>
  );
}
