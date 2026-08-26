// src/components/shared/FloatingNumbers.jsx
import React, { useMemo } from 'react';
import './FloatingNumbers.css';

const SYMBOLS = ['➗', '✖️', '🍎', '🍪', '📦', '🧁', '⭐', '✨', '🦊', '🧩', '12÷3', '15÷5', '20÷4', '4×3', '5×5'];

export default function FloatingNumbers() {
  const items = useMemo(() => {
    return Array.from({ length: 16 }, (_, i) => ({
      id: i,
      symbol: SYMBOLS[i % SYMBOLS.length],
      left: `${(i * 6.2 + (i % 3) * 3.5) % 94}%`,
      duration: `${14 + (i % 6) * 3}s`,
      delay: `${(i * 1.3) % 8}s`,
      size: `${1.1 + (i % 4) * 0.3}rem`,
      opacity: 0.08 + (i % 3) * 0.04,
    }));
  }, []);

  return (
    <div className="floating-symbols-container" aria-hidden="true">
      {items.map((item) => (
        <span
          key={item.id}
          className="floating-symbol"
          style={{
            left: item.left,
            animationDuration: item.duration,
            animationDelay: item.delay,
            fontSize: item.size,
            opacity: item.opacity,
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
}
