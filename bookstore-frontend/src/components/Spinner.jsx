// src/components/Spinner.jsx
import React from 'react'

export default function Spinner({ size = 40, text = 'Loading...' }) {
  const style = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
  }
  const dotStyle = {
    width: size / 6,
    height: size / 6,
    borderRadius: '50%',
    background: 'var(--accent)',
    animation: 'spinPulse 1s linear infinite',
  }

  return (
    <div style={style}>
      <div style={{ display: 'flex', gap: 6 }}>
        <div style={dotStyle}></div>
        <div style={{ ...dotStyle, animationDelay: '0.15s' }}></div>
        <div style={{ ...dotStyle, animationDelay: '0.30s' }}></div>
      </div>
      <div className="small" style={{ color: '#334155' }}>{text}</div>

      <style>{`
        @keyframes spinPulse {
          0% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(-6px); opacity: 0.7; }
          100% { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
