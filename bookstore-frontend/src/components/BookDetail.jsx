import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import api from '../services/api'
import { useToast } from '../contexts/ToastContext'
import Spinner from './Spinner' 

export default function BookDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToast } = useToast()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const res = await api.get(`/books/${id}/`)
        setBook(res.data)
      } catch (err) {
        console.error(err)
        addToast('Failed to load book', 'error')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id, addToast])

  if (loading) return (
  <div className="card" style={{ display: 'flex', justifyContent: 'center', padding: 30 }}>
    <Spinner text="Loading book..." />
  </div>
)
  if (!book) return <div className="card"><p>Book not found.</p></div>

  return (
    <div>
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 20 }}>
          <div>
            <h2 style={{ margin: 0 }}>{book.title}</h2>
            <div className="small" style={{ marginTop: 6 }}>by {book.author}</div>
            <div style={{ marginTop: 8, color: '#334155' }}>
              <strong>Category:</strong> {book.category || '—'} • <strong>Publisher:</strong> {book.publisher || '—'}
            </div>
            <div style={{ marginTop: 8, color: '#334155' }}>
              <strong>Published:</strong> {book.published_date || '—'}
            </div>
            <p style={{ marginTop: 12, color: '#475569' }}>{book.description || 'No description available.'}</p>
          </div>

          <div style={{ minWidth: 180, textAlign: 'right' }}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>₹{book.price ?? '—'}</div>
            <div className="small" style={{ marginTop: 6 }}>Stock: {book.stock ?? 0}</div>
            <div style={{ marginTop: 12 }}>
              <button className="btn btn-primary" onClick={() => navigate(`/edit/${book.id}`)}>Edit</button>
              <Link to="/" style={{ marginLeft: 8 }} className="btn">Back</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Details</h3>
        <table className="table" style={{ width: '100%' }}>
          <tbody>
            <tr><th>ISBN</th><td>{book.isbn || '—'}</td></tr>
            <tr><th>Created At</th><td>{book.created_at ? new Date(book.created_at).toLocaleString() : '—'}</td></tr>
            <tr><th>Updated At</th><td>{book.updated_at ? new Date(book.updated_at).toLocaleString() : '—'}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
