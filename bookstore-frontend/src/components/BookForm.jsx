/*import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../services/api'

export default function BookForm({ edit=false }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: '', author: '', isbn: '', category: '',
    publisher: '', published_date: '', price: '', stock: '', description: ''
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (edit && id) {
      setLoading(true)
      api.get(`/books/${id}/`)
        .then(res => setForm({
          ...res.data,
          price: res.data.price ?? '',
          stock: res.data.stock ?? ''
        }))
        .catch(err => {
          console.error(err)
          alert('Failed to load book')
        })
        .finally(() => setLoading(false))
    }
  }, [edit, id])

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (edit) {
        await api.put(`/books/${id}/`, form)
      } else {
        await api.post('/books/', form)
      }
      navigate('/')
    } catch (err) {
      console.error(err)
      // try to display API validation errors
      const message = err && err.errors ? JSON.stringify(err.errors) : (err.detail || 'Failed to save')
      alert(message)
    }
  }

  return (
    <div>
      <h2>{edit ? 'Edit Book' : 'Add Book'}</h2>
      {loading ? <p>Loading...</p> : (
        <form onSubmit={handleSubmit}>
          <div><label>Title<br /><input name="title" value={form.title} onChange={handleChange} required /></label></div>
          <div><label>Author<br /><input name="author" value={form.author} onChange={handleChange} required /></label></div>
          <div><label>ISBN<br /><input name="isbn" value={form.isbn||''} onChange={handleChange} /></label></div>
          <div><label>Category<br /><input name="category" value={form.category||''} onChange={handleChange} /></label></div>
          <div><label>Publisher<br /><input name="publisher" value={form.publisher||''} onChange={handleChange} /></label></div>
          <div><label>Published Date<br /><input type="date" name="published_date" value={form.published_date||''} onChange={handleChange} /></label></div>
          <div><label>Price<br /><input type="number" step="0.01" name="price" value={form.price||''} onChange={handleChange} /></label></div>
          <div><label>Stock<br /><input type="number" name="stock" value={form.stock||''} onChange={handleChange} /></label></div>
          <div><label>Description<br /><textarea name="description" value={form.description||''} onChange={handleChange} /></label></div>
          <div style={{ marginTop: 10 }}>
            <button type="submit">{edit ? 'Save' : 'Create'}</button>
            <button type="button" onClick={() => navigate('/')} style={{ marginLeft: 8 }}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  )
}*/

import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../services/api'
import { useToast } from '../contexts/ToastContext'

export default function BookForm({ edit = false }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToast } = useToast()   // <-- must be inside component

  const emptyForm = {
    title: '', author: '', isbn: '', category: '',
    publisher: '', published_date: '', price: '', stock: '', description: ''
  }

  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})   // server or validation errors

  useEffect(() => {
    if (edit && id) {
      setLoading(true)
      api.get(`/books/${id}/`)
        .then(res => {
          const data = res.data
          setForm({
            title: data.title || '',
            author: data.author || '',
            isbn: data.isbn || '',
            category: data.category || '',
            publisher: data.publisher || '',
            published_date: data.published_date || '',
            price: data.price || '',
            stock: data.stock || '',
            description: data.description || '',
          })
        })
        .catch(err => {
          console.error(err)
          addToast('Failed to load book for editing', 'error')
        })
        .finally(() => setLoading(false))
    }
  }, [edit, id, addToast])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: null })) // clear field error on change
  }

  const validateClient = () => {
    const cerrors = {}
    if (!form.title || form.title.trim().length < 2) cerrors.title = 'Title is required (min 2 chars).'
    if (!form.author || form.author.trim().length < 2) cerrors.author = 'Author is required.'
    if (form.price !== '' && Number(form.price) < 0) cerrors.price = 'Price cannot be negative.'
    if (form.stock !== '' && Number(form.stock) < 0) cerrors.stock = 'Stock cannot be negative.'
    return cerrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})
    const clientErr = validateClient()
    if (Object.keys(clientErr).length) {
      setErrors(clientErr)
      addToast('Please fix form errors before submitting', 'error')
      return
    }

    setLoading(true)
    try {
      if (edit) {
        await api.put(`/books/${id}/`, form)
        addToast('Book updated successfully', 'success')
      } else {
        await api.post('/books/', form)
        addToast('Book created successfully', 'success')
      }
      navigate('/')
    } catch (err) {
      console.error('Save error', err)
      // normalize backend error structure: could be { field: [msg] } or { errors: {...} } or { detail: '...' }
      if (err && typeof err === 'object') {
        if (err.errors) setErrors(err.errors)
        else if (err.detail) setErrors({ non_field: String(err.detail) })
        else {
          // map possible field lists
          const mapped = {}
          Object.keys(err).forEach(k => {
            const v = err[k]
            mapped[k] = Array.isArray(v) ? v.join(' ') : String(v)
          })
          setErrors(mapped)
        }
      } else {
        setErrors({ non_field: 'Unknown error' })
      }

      // Show a toast with a useful message (prefer server detail if present)
      const toastMsg = (err && (err.detail || JSON.stringify(err))) || 'Failed to save book'
      addToast(toastMsg, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2>{edit ? 'Edit Book' : 'Add Book'}</h2>
      <div className="card">
        <form onSubmit={handleSubmit}>
          {/* server non-field error */}
          {errors.non_field && <div style={{ marginBottom: 10, color: 'var(--danger)' }}>{errors.non_field}</div>}

          <div className="form-row">
            <label>Title</label>
            <input className="input" name="title" value={form.title} onChange={handleChange} />
            {errors.title && <div className="small" style={{ color: 'var(--danger)' }}>{errors.title}</div>}
          </div>

          <div className="form-row">
            <label>Author</label>
            <input className="input" name="author" value={form.author} onChange={handleChange} />
            {errors.author && <div className="small" style={{ color: 'var(--danger)' }}>{errors.author}</div>}
          </div>

          <div className="form-row" style={{ display: 'flex', gap: 12 }}>
            <div style={{ flex: 1 }}>
              <label>ISBN</label>
              <input className="input" name="isbn" value={form.isbn} onChange={handleChange} />
              {errors.isbn && <div className="small" style={{ color: 'var(--danger)' }}>{errors.isbn}</div>}
            </div>
            <div style={{ width: 140 }}>
              <label>Price</label>
              <input className="input" type="number" step="0.01" name="price" value={form.price} onChange={handleChange} />
              {errors.price && <div className="small" style={{ color: 'var(--danger)' }}>{errors.price}</div>}
            </div>
            <div style={{ width: 120 }}>
              <label>Stock</label>
              <input className="input" type="number" name="stock" value={form.stock} onChange={handleChange} />
              {errors.stock && <div className="small" style={{ color: 'var(--danger)' }}>{errors.stock}</div>}
            </div>
          </div>

          <div className="form-row">
            <label>Category</label>
            <input className="input" name="category" value={form.category} onChange={handleChange} />
          </div>

          <div className="form-row">
            <label>Publisher</label>
            <input className="input" name="publisher" value={form.publisher} onChange={handleChange} />
          </div>

          <div className="form-row">
            <label>Published Date</label>
            <input className="input" type="date" name="published_date" value={form.published_date} onChange={handleChange} />
          </div>

          <div className="form-row">
            <label>Description</label>
            <textarea className="input" rows="4" name="description" value={form.description} onChange={handleChange} />
            {errors.description && <div className="small" style={{ color: 'var(--danger)' }}>{errors.description}</div>}
          </div>

          <div style={{ marginTop: 12 }}>
            <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Saving...' : (edit ? 'Save' : 'Create')}</button>
            <button type="button" className="btn" style={{ marginLeft: 8 }} onClick={() => navigate('/')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}


