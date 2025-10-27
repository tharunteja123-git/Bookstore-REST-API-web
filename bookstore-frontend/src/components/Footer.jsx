import React from 'react'

export default function Footer() {
  return (
    <footer style={{
      marginTop: 40,
      padding: '12px 20px',
      textAlign: 'center',
      borderTop: '1px solid #e5e7eb',
      color: '#6b7280',
      fontSize: 14
    }}>
      © {new Date().getFullYear()} BookStore App — Built with React & Django
    </footer>
  )
}
