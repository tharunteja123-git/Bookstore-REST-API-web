import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound(){
  return (
    <div className="card" style={{ textAlign: 'center', padding: 40 }}>
      <h1 style={{ margin: 0, fontSize: 48 }}>404</h1>
      <p className="small" style={{ marginTop: 8 }}>Page not found</p>
      <p style={{ marginTop: 12, color: '#475569' }}>
        The page you're looking for doesn't exist or was removed.
      </p>
      <div style={{ marginTop: 18 }}>
        <Link to="/" className="btn btn-primary" style={{ textDecoration: 'none' }}>Go to Home</Link>
      </div>
    </div>
  )
}
