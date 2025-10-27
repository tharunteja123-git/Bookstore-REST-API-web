// src/components/Toast.jsx
import React, { useEffect } from 'react'

export default function Toast({ id, message, type = 'info', onClose }) {
  useEffect(() => {
    const t = setTimeout(() => onClose(id), 4000)
    return () => clearTimeout(t)
  }, [id, onClose])

  const bg = type === 'error' ? '#fdecea' : (type === 'success' ? '#ecfdf5' : '#eef2ff')
  const border = type === 'error' ? '#fda4af' : (type === 'success' ? '#86efac' : '#93c5fd')
  const color = type === 'error' ? '#991b1b' : (type === 'success' ? '#065f46' : '#1e3a8a')

  return (
    <div style={{
      background: bg,
      border: `1px solid ${border}`,
      color,
      padding: '10px 12px',
      borderRadius: 8,
      boxShadow: '0 6px 18px rgba(2,6,23,0.06)',
      marginBottom: 8,
      minWidth: 220,
    }}>
      {message}
    </div>
  )
}
