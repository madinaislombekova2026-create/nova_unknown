import { PatternCell } from '../types/nova';

export function PatternGlyphSvg({ cell }: { cell: PatternCell }) {
  const renderShape = (scale: number) => {
    const strokeColor = scale === 1 ? '#22D3EE' : scale === 0.68 ? '#60A5FA' : '#A78BFA';
    if (cell.shape === 'circle') {
      return (
        <circle
          cx="24"
          cy="24"
          r={16 * scale}
          stroke={strokeColor}
          strokeWidth="1.75"
          fill="none"
        />
      );
    }
    if (cell.shape === 'square') {
      const size = 28 * scale;
      const offset = 24 - size / 2;
      return (
        <rect
          x={offset}
          y={offset}
          width={size}
          height={size}
          stroke={strokeColor}
          strokeWidth="1.75"
          fill="none"
        />
      );
    }
    if (cell.shape === 'diamond') {
      const d = 17 * scale;
      return (
        <polygon
          points={`24,${24 - d} ${24 + d},24 24,${24 + d} ${24 - d},24`}
          stroke={strokeColor}
          strokeWidth="1.75"
          fill="none"
        />
      );
    }
    const r = 17 * scale;
    return (
      <polygon
        points={`24,${24 - r} ${24 + r * 0.88},${24 + r * 0.72} ${24 - r * 0.88},${24 + r * 0.72}`}
        stroke={strokeColor}
        strokeWidth="1.75"
        fill="none"
      />
    );
  };

  const scales = cell.rings === 1 ? [1] : cell.rings === 2 ? [1, 0.64] : [1, 0.68, 0.36];

  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      className="mx-auto"
      style={{ transform: `rotate(${cell.rotation}deg)` }}
      aria-hidden="true"
    >
      {scales.map((s, idx) => (
        <g key={idx}>{renderShape(s)}</g>
      ))}
    </svg>
  );
}
