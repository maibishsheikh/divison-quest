// src/components/gamification/StarRating.jsx
import React from 'react';

export default function StarRating({ stars = 0, maxStars = 3, size = 'md' }) {
  const fontSize = size === 'sm' ? '0.9rem' : size === 'lg' ? '1.6rem' : '1.2rem';

  return (
    <div style={{ display: 'inline-flex', gap: '3px', fontSize, userSelect: 'none' }} aria-label={`${stars} out of ${maxStars} stars`}>
      {Array.from({ length: maxStars }).map((_, i) => (
        <span
          key={i}
          style={{
            filter: i < stars ? 'none' : 'grayscale(100%) opacity(30%)',
            transition: 'transform 0.2s',
          }}
        >
          ⭐
        </span>
      ))}
    </div>
  );
}
