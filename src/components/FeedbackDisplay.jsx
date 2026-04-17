import React from 'react';

const FeedbackDisplay = ({ correct, rt }) => (
  <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '14px' }}>
    <div
      style={{
        fontFamily: 'Montserrat, sans-serif',
        fontSize: '51px',
        fontWeight: '700',
        letterSpacing: '-0.9px',
        lineHeight: 1.15,
        color: correct ? '#2d6a2d' : '#b33030',
      }}
    >
      {correct ? 'Correct' : 'Wrong'}
    </div>
    <div
      style={{
        fontFamily: 'Poppins, sans-serif',
        fontSize: '21px',
        color: '#82828e',
        fontWeight: '400',
        letterSpacing: '0.15px',
      }}
    >
      RT: {rt}ms
    </div>
  </div>
);

export default FeedbackDisplay;
