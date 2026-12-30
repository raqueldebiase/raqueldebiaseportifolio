import React from 'react';

export type Shape = [height: number, radius: number][];

interface RelicProps {
  shape: Shape;
}

const TILT = 0.2;
const ANGLES = Array.from({ length: 12 }, (_, index) => (index * Math.PI) / 6);

const Relic: React.FC<RelicProps> = ({ shape }) => (
  <svg
    viewBox="0 0 100 200"
    className="relic w-full h-full"
    fill="none"
    stroke="#F0D9A8"
    strokeWidth={0.5}
  >
    {shape.map(([height, radius]) => (
      <ellipse key={height} cx={50} cy={height} rx={radius} ry={radius * TILT} />
    ))}
    {ANGLES.map((angle) => (
      <polyline
        key={angle}
        opacity={Math.sin(angle) < 0 ? 0.3 : 0.8}
        points={shape
          .map(([height, radius]) => {
            const x = 50 + radius * Math.cos(angle);
            const y = height + radius * TILT * Math.sin(angle);
            return `${x.toFixed(2)},${y.toFixed(2)}`;
          })
          .join(' ')}
      />
    ))}
  </svg>
);

export default Relic;
