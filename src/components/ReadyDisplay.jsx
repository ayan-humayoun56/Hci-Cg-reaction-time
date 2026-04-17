import React from 'react';

const ReadyDisplay = () => (
  <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '14px' }}>
    <div
      style={{
        fontFamily: 'Poppins, sans-serif',
        fontSize: '28px',
        fontWeight: '700',
        background: 'linear-gradient(135deg, #1e5a96 0%, #2573b8 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        letterSpacing: '-0.3px',
        lineHeight: 1.3,
      }}
    >
      Press SPACE bar to start
    </div>
    <div
      style={{
        fontFamily: 'Poppins, sans-serif',
        fontSize: '12px',
        color: '#8590a8',
        fontWeight: '500',
        letterSpacing: '0.3px',
      }}
    >
      [A] for alphabet  |  [D] for digit
    </div>
  </div>
);

export default ReadyDisplay;
