// src/components/FactFamilyTriangle.jsx
// Topic-adapted equivalent of reference's EqualGroupsDiagram.jsx
// Same SVG structure, same prop contract, relabelled for division fact families:
// Dividend (top) ÷ Divisor (bottom-left) = Quotient (bottom-right)

export default function FactFamilyTriangle({ dividend, divisor, quotient, missing = 'none', animated = false }) {
  const isMissing = (slot) => missing === slot;
  const display = (val, slot) => isMissing(slot) ? '?' : val;
  const fillFor = (slot) => isMissing(slot) ? '#FFF9C4' : (slot === 'dividend' ? '#4A90D9' : '#FF8A50');
  const strokeFor = (slot) => isMissing(slot) ? '#FFB300' : (slot === 'dividend' ? '#2E5C8A' : '#E65C00');
  const dashFor = (slot) => isMissing(slot) ? '6 4' : 'none';

  return (
    <svg
      viewBox="0 0 280 230"
      className={`equal-groups-diagram${animated ? ' animated' : ''}`}
      role="img"
      aria-label={`Fact family triangle: ${dividend} divided by ${divisor} equals ${quotient}`}
    >
      {/* Branch lines */}
      <line x1="140" y1="78" x2="75"  y2="152" stroke="#9B8AC4" strokeWidth="3" />
      <line x1="140" y1="78" x2="205" y2="152" stroke="#9B8AC4" strokeWidth="3" />

      {/* Dividend — top circle */}
      <circle cx="140" cy="52" r="44" fill={fillFor('dividend')} stroke={strokeFor('dividend')}
        strokeWidth="3" strokeDasharray={dashFor('dividend')} />
      <text x="140" y="59" textAnchor="middle" className="diagram-num">{display(dividend, 'dividend')}</text>
      <text x="140" y="18" textAnchor="middle" className="diagram-label">Dividend</text>

      {/* Divisor — bottom-left */}
      <circle cx="75" cy="178" r="36" fill={fillFor('divisor')} stroke={strokeFor('divisor')}
        strokeWidth="3" strokeDasharray={dashFor('divisor')} />
      <text x="75" y="185" textAnchor="middle" className="diagram-num">{display(divisor, 'divisor')}</text>
      <text x="75" y="224" textAnchor="middle" className="diagram-label">Divisor</text>

      {/* Quotient — bottom-right */}
      <circle cx="205" cy="178" r="36" fill={fillFor('quotient')} stroke={strokeFor('quotient')}
        strokeWidth="3" strokeDasharray={dashFor('quotient')} />
      <text x="205" y="185" textAnchor="middle" className="diagram-num">{display(quotient, 'quotient')}</text>
      <text x="205" y="224" textAnchor="middle" className="diagram-label">Quotient</text>
    </svg>
  );
}
