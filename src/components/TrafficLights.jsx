import React from 'react';

const TrafficLights = () => {
  const trafficLightStyle = (color) => ({
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    backgroundColor: color,
  });

  return (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <div style={trafficLightStyle('#FF5F56')}></div>
      <div style={trafficLightStyle('#FFBD2E')}></div>
      <div style={trafficLightStyle('#27C93F')}></div>
    </div>
  );
};

export default TrafficLights;
