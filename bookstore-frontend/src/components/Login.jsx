/*import React, { useState } from 'react'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [form, setForm] = useState({ username: '', password: '' })
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try{
      const res = await api.post('/auth/login/', form)   // note: base is /api
      const { access, refresh } = res.data
      localStorage.setItem('access_token', access)
      localStorage.setItem('refresh_token', refresh)
      alert('Login success')
      navigate('/')
    }catch(err){
      console.error(err)
      alert('Login failed: ' + (err.detail || JSON.stringify(err)))
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="username" value={form.username} onChange={(e)=>setForm({...form, username:e.target.value})} placeholder="username" required />
      <input type="password" name="password" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})} placeholder="password" required />
      <button type="submit">Login</button>
    </form>
  )
}*/

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api, { setTokens } from '../services/api'
import { useToast } from '../contexts/ToastContext'


export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const { addToast } = useToast()


  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const res = await api.post('/auth/login/', form)
      const { access, refresh } = res.data
      // store tokens
      localStorage.setItem('access_token', access)
      localStorage.setItem('refresh_token', refresh)
      // store username for header display (use response username if provided, else form)
      const username = res.data.username || form.username || ''
      if (username) localStorage.setItem('username', username)
      if (setTokens) setTokens(access, refresh)
      addToast('Logged in successfully', 'success')
      navigate('/') // go to books
    } catch (err) {
      console.error('Login error', err)
      const msg = (err && (err.detail || err.non_field || JSON.stringify(err))) || 'Login failed'
      setError(msg)
      addToast(msg, 'error')

    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 480, margin: '0 auto' }}>
      <h2>Login</h2>
      <div className="card">
        <form onSubmit={handleSubmit}>
          {error && <div style={{ color: 'var(--danger)', marginBottom: 10 }}>{error}</div>}

          <div className="form-row">
            <label>Username</label>
            <input className="input" name="username" value={form.username} onChange={handleChange} required />
          </div>

          <div className="form-row">
            <label>Password</label>
            <input className="input" type="password" name="password" value={form.password} onChange={handleChange} required />
          </div>

          <div style={{ marginTop: 12 }}>
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
            <button type="button" className="btn" style={{ marginLeft: 8 }} onClick={() => navigate('/')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}

