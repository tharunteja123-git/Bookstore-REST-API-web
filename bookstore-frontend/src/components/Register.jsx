/*import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api';
import { useToast } from '../contexts/ToastContext'

export default function Register(){
  const [form, setForm] = useState({ username:'', email:'', password:'', first_name:'', last_name:'' })
  const [loading, setLoading] = useState(false)
  const { addToast } = useToast()
  const navigate = useNavigate()

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post("/auth/register/", form)
      addToast('Account created. Please login.', 'success')
      navigate('/login')
    } catch (err) {
      console.error('Register error', err)
      const msg = (err && (err.non_field || err.detail)) || 'Registration failed'
      addToast(msg, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 520, margin: '0 auto' }}>
      <h2>Register</h2>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Username</label>
            <input className="input" name="username" value={form.username} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label>Email</label>
            <input className="input" name="email" value={form.email} onChange={handleChange} type="email" />
          </div>
          <div className="form-row">
            <label>Password</label>
            <input className="input" name="password" value={form.password} onChange={handleChange} type="password" required />
          </div>
          <div className="form-row" style={{ display:'flex', gap:8 }}>
            <input className="input" name="first_name" value={form.first_name} onChange={handleChange} placeholder="First name" />
            <input className="input" name="last_name" value={form.last_name} onChange={handleChange} placeholder="Last name" />
          </div>

          <div style={{ marginTop:12 }}>
            <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create account'}</button>
            <button type="button" className="btn" style={{ marginLeft:8 }} onClick={() => navigate('/login')}>Go to Login</button>
          </div>
        </form>
      </div>
    </div>
  )
}*/
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import { useToast } from '../contexts/ToastContext'

export default function Register() {
  const [form, setForm] = useState({ username:'', email:'', password:'', first_name:'', last_name:'' })
  const [loading, setLoading] = useState(false)
  const { addToast } = useToast()
  const navigate = useNavigate()

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/auth/register/', form)     // <-- use api instance (baseURL applied)
      addToast('Account created. Please login.', 'success')
      navigate('/login')
    } catch (err) {
      console.error('Register error', err)
      // Prefer server-provided messages if available
      const data = err.response?.data
      const msg = data?.detail || data?.non_field || (data && JSON.stringify(data)) || err.message || 'Registration failed'
      addToast(msg, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 520, margin: '0 auto' }}>
      <h2>Register</h2>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Username</label>
            <input className="input" name="username" value={form.username} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label>Email</label>
            <input className="input" name="email" value={form.email} onChange={handleChange} type="email" />
          </div>
          <div className="form-row">
            <label>Password</label>
            <input className="input" name="password" value={form.password} onChange={handleChange} type="password" required />
          </div>
          <div className="form-row" style={{ display:'flex', gap:8 }}>
            <input className="input" name="first_name" value={form.first_name} onChange={handleChange} placeholder="First name" />
            <input className="input" name="last_name" value={form.last_name} onChange={handleChange} placeholder="Last name" />
          </div>

          <div style={{ marginTop:12 }}>
            <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create account'}</button>
            <button type="button" className="btn" style={{ marginLeft:8 }} onClick={() => navigate('/login')}>Go to Login</button>
          </div>
        </form>
      </div>
    </div>
  )
}

