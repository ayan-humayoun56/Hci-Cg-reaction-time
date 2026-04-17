import React from 'react';

const StatusBadge = ({ status }) => (
  <div
    style={{
      border: '2px solid #c5d2f0',
      background: 'linear-gradient(135deg, #f0f5ff 0%, #eff2fb 100%)',
      borderRadius: '22px',
      padding: '7px 16px',
      fontFamily: 'Poppins, sans-serif',
      fontSize: '10px',
      color: '#3d4a6b',
      whiteSpace: 'nowrap',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    }}
  >
    {status}
  </div>
);

export default StatusBadge;
