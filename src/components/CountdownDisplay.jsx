import React from 'react';

const CountdownDisplay = ({ value }) => (
  <div
    style={{
      fontWeight: '700',
      textAlign: 'center',
      lineHeight: 1,
      background: 'linear-gradient(135deg, #1a1a3e 0%, #3d4a6b 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      fontSize: '78px',
      letterSpacing: '-1.2px',
      fontFamily: 'Montserrat, sans-serif',
    }}
  >
    {value}
  </div>
);

export default CountdownDisplay;
