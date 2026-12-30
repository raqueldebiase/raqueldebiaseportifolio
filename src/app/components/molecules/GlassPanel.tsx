import React from 'react';

interface GlassPanelProps {
  side: 'left' | 'right';
}

const GlassPanel: React.FC<GlassPanelProps> = ({ side }) => (
  <div className={`glass glass-${side}`}>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full" aria-hidden="true">
      <polygon
        points={side === 'left' ? '0,0 100,6 100,94 0,100' : '0,6 100,0 100,100 0,94'}
        fill="none"
        stroke="#E1F3F7"
        strokeWidth={3}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  </div>
);

export default GlassPanel;
