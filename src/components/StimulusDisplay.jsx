import React from 'react';

const StimulusDisplay = ({ stimulus }) => (
  <div
    style={{
      fontWeight: '700',
      textAlign: 'center',
      lineHeight: 1,
      background: 'linear-gradient(135deg, #1a1a3e 0%, #3d4a6b 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      fontSize: '105px',
      letterSpacing: '-1.3px',
      fontFamily: 'Montserrat, sans-serif',
    }}
  >
    {stimulus}
  </div>
);

export default StimulusDisplay;
