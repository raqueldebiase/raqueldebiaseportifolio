import React from 'react';
import Relic, { Shape } from '../atoms/Relic';

interface GlassPanelProps {
  shape: Shape;
  side: number;
  depth: number;
  order: number;
}

const GlassPanel: React.FC<GlassPanelProps> = ({ shape, side, depth, order }) => (
  <div
    className="glass-panel"
    style={{ '--side': side, '--depth': depth, '--order': order } as React.CSSProperties}
  >
    <div className="glass">
      <Relic shape={shape} />
    </div>
    <div className="glass glass-reflection">
      <Relic shape={shape} />
    </div>
  </div>
);

export default GlassPanel;
