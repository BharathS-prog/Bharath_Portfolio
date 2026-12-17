import React from 'react';

/**
 * Lightweight, GPU-cheap ambient background.
 * Pure CSS radial gradients + a faded grid. No canvas, no WebGL, no scroll listeners.
 */
export const AmbientBackground: React.FC = () => {
  return (
    <div className="ambient-bg" aria-hidden="true">
      <div className="ambient-grid" />
    </div>
  );
};

export default AmbientBackground;
