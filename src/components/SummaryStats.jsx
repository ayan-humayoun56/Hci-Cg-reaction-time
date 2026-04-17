import React from 'react';

const SummaryStats = ({ stats }) => (
  <>
    <h2
      style={{
        fontFamily: 'Montserrat, sans-serif',
        fontSize: '26px',
        fontWeight: '700',
        background: 'linear-gradient(135deg, #1a1a3e 0%, #3d4a6b 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '26px',
        textAlign: 'left',
        letterSpacing: '-0.5px',
        margin: 0,
      }}
    >
      Session Summary
    </h2>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0, marginBottom: '20px' }}>
      {[
        `Average RT: ${stats.averageRt}ms`,
        `Fastest RT: ${stats.fastestRt}ms`,
        `Slowest RT: ${stats.slowestRt}ms`,
        `Accuracy: ${stats.accuracy}%`,
        `Total Correct: ${stats.totalCorrect}/10`,
      ].map((stat, idx) => (
        <div
          key={idx}
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: '14px',
            color: '#2c2c48',
            lineHeight: 2.4,
            fontWeight: '500',
            letterSpacing: '0.2px',
          }}
        >
          {stat}
        </div>
      ))}
    </div>
    <div
      style={{
        height: '2px',
        background: 'linear-gradient(90deg, transparent 0%, #d0d8eb 50%, transparent 100%)',
        margin: '26px 0',
      }}
    ></div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      {[
        'Reaction time = perception + decision + motor response.',
        'Humans usually show a baseline delay of around 200 ms.',
        'There is a speed-accuracy tradeoff in rapid tasks.',
        'This task reflects cognitive and motor limits in HCI systems.',
      ].map((note, idx) => (
        <p
          key={idx}
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: '13px',
            color: '#7a7f97',
            lineHeight: 2.1,
            fontWeight: '400',
            margin: 0,
            letterSpacing: '0.2px',
          }}
        >
          {note}
        </p>
      ))}
    </div>
  </>
);

export default SummaryStats;
