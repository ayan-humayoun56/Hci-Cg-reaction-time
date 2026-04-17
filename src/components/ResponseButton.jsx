import React, { useState } from 'react';

const ResponseButton = ({ label, sublabel, onClick, isActive }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => isActive && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        width: '150px',
        height: '80px',
        border: '2px solid #d0d8eb',
        background: isHovered
          ? 'linear-gradient(135deg, #f0f5fd 0%, #e8f0fc 100%)'
          : 'linear-gradient(135deg, #f8fafe 0%, #f0f5fd 100%)',
        borderColor: isHovered ? '#c5d2f0' : '#d0d8eb',
        borderRadius: '14px',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        transition: 'all 0.2s ease',
        fontFamily: 'Poppins, sans-serif',
        boxShadow: isHovered ? '0 4px 10px rgba(61, 74, 107, 0.12)' : '0 2px 6px rgba(61, 74, 107, 0.06)',
        opacity: isActive ? 1 : 0.4,
        pointerEvents: isActive ? 'auto' : 'none',
        transform: isHovered ? 'translateY(-1px)' : 'translateY(0)',
      }}
    >
      <div
        style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '32px',
          fontWeight: '700',
          background: 'linear-gradient(135deg, #1a1a3e 0%, #3d4a6b 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: '-0.7px',
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: 'Poppins, sans-serif',
          fontSize: '9px',
          color: '#7a7f97',
          textTransform: 'uppercase',
          letterSpacing: '0.8px',
          fontWeight: '600',
        }}
      >
        {sublabel}
      </div>
    </button>
  );
};

export default ResponseButton;
