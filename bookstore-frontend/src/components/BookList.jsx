/*import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function BookList() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const fetchBooks = async (q = '') => {
    setLoading(true)
    try {
      const params = {}
      if (q) params.search = q
      const res = await api.get('/books/', { params })
      // handle paginated results (DRF returns {results: [...]})
      const data = res.data.results ?? res.data
      setBooks(data)
    } catch (err) {
      console.error('Failed to fetch books', err)
      const detail = err && err.response ? JSON.stringify(err.response.data) : err.message || err
      alert('Failed to fetch books: ' + detail)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this book?')) return
    try {
      await api.delete(`/books/${id}/`)
      setBooks((prev) => prev.filter((b) => b.id !== id))
    } catch (err) {
      console.error(err)
      alert('Delete failed')
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    fetchBooks(query)
  }

  return (
    <div>
      <form onSubmit={handleSearch} style={{ marginBottom: 12 }}>
        <input
          placeholder="Search by title / author / isbn"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: 6, width: 300 }}
        />
        <button style={{ marginLeft: 8 }} type="submit">Search</button>
        <button style={{ marginLeft: 8 }} type="button" onClick={() => { setQuery(''); fetchBooks(); }}>Reset</button>
      </form>

      {loading ? <p>Loading...</p> : (
        <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th>ID</th><th>Title</th><th>Author</th><th>Price</th><th>Stock</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.length === 0 && <tr><td colSpan="6">No books found</td></tr>}
            {books.map(book => (
              <tr key={book.id}>
                <td>{book.id}</td>
                <td><Link to={`/books/${book.id}`}>{book.title}</Link></td>
                <td>{book.author}</td>
                <td>{book.price}</td>
                <td>{book.stock}</td>
                <td>
                  <button onClick={() => navigate(`/edit/${book.id}`)}>Edit</button>
                  <button onClick={() => handleDelete(book.id)} style={{ marginLeft: 8 }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}*/

import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'
import { useToast } from '../contexts/ToastContext'

export default function BookList() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [query, setQuery] = useState('')
  const [pageInfo, setPageInfo] = useState({ next: null, previous: null, current: 1 })
  const navigate = useNavigate()
  const { addToast } = useToast()
  const isLoggedIn = !!localStorage.getItem('access_token')

  const fetchBooks = async (q = '', url = null) => {
    setLoading(true)
    try {
      let res
      if (url) {
        res = await api.get(url.replace(api.defaults.baseURL, ''))
      } else {
        const params = {}
        if (q) params.search = q
        res = await api.get('/books/', { params })
      }

      const data = res.data.results ?? res.data
      setBooks(data)

      if (res.data.count !== undefined) {
        setPageInfo({
          next: res.data.next,
          previous: res.data.previous,
          current: parseInt(new URLSearchParams(res.request.responseURL.split('?')[1] || '').get('page') || 1)
        })
      } else {
        setPageInfo({ next: null, previous: null, current: 1 })
      }
    } catch (err) {
      console.error('Failed to fetch books', err)
      addToast('Failed to fetch books', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchBooks() }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this book?')) return
    try {
      await api.delete(`/books/${id}/`)
      addToast('Book deleted successfully', 'success')
      setBooks(prev => prev.filter(b => b.id !== id))
    } catch (err) {
      console.error(err)
      addToast('Failed to delete book', 'error')
    }
  }

  const handleSearch = (e) => { e.preventDefault(); fetchBooks(query) }
  const goNext = () => pageInfo.next && fetchBooks('', pageInfo.next)
  const goPrev = () => pageInfo.previous && fetchBooks('', pageInfo.previous)

  return (
    <div style={{ maxWidth: 1100, margin: '28px auto', padding: 20 }}>
      {/* Search & Actions */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
        marginBottom: 18
      }}>
        <form onSubmit={handleSearch} style={{
          display: 'flex',
          gap: 8,
          alignItems: 'center',
          flex: 1,
          maxWidth: 760
        }}>
          <input
            className="input"
            placeholder="Search by title / author / isbn"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: 8,
              border: '1px solid #dbeafe',
              boxShadow: 'inset 0 1px 0 rgba(2,6,23,0.02)'
            }}
          />
          <button className="btn btn-primary" type="submit" style={{
            background: '#1e40af', color: '#fff', borderRadius: 8, padding: '9px 14px'
          }}>Search</button>

          <button className="btn" type="button" onClick={() => { setQuery(''); fetchBooks(); }} style={{
            borderRadius: 8, padding: '9px 12px', background: '#eef2ff'
          }}>Reset</button>
        </form>

        <div style={{ display: 'flex', gap: 8 }}>
          {isLoggedIn && (
            <button onClick={() => navigate('/create')} className="btn" style={{
              background: '#2563eb', color: '#fff', padding: '9px 14px', borderRadius: 8
            }}>+ Add Book</button>
          )}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="card" style={{ padding: 40, textAlign: 'center' }}>
          <div className="small">Loading books…</div>
        </div>
      ) : books.length === 0 ? (
        <div className="card" style={{ padding: 30, textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: 16, color: '#334155' }}>No books found. Try adding one or change search.</p>
        </div>
      ) : (
        <>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))',
            gap: 16
          }}>
            {books.map(book => (
              <article key={book.id} className="card" style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: 16,
                border: '1px solid #e0e7ff',
                background: '#ffffff',
                borderRadius: 10
              }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: 18, color: '#0f172a' }}>{book.title}</h3>
                  <div className="small" style={{ marginTop: 8, color: '#334155' }}>{book.author}</div>

                  <div style={{ marginTop: 10, display: 'flex', gap: 8, alignItems: 'center' }}>
                    <div style={{
                      background: '#eff6ff', color: '#1e3a8a', padding: '6px 8px', borderRadius: 6, fontSize: 13
                    }}>₹{book.price ?? '—'}</div>
                    <div className="small" style={{ color: '#475569' }}>Stock: {book.stock ?? 0}</div>
                  </div>

                  <p style={{ marginTop: 10, color: '#475569', fontSize: 14 }}>
                    {book.description ? (book.description.length > 140 ? book.description.slice(0, 140) + '…' : book.description) : 'No description'}
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                  <div>
                    <Link to={`/books/${book.id}`} style={{ color: '#1e40af', marginRight: 10 }}>View</Link>
                    {isLoggedIn && (
                      <button className="btn" onClick={() => navigate(`/edit/${book.id}`)} style={{
                        marginRight: 8, padding: '6px 10px', borderRadius: 6, background: '#e6eefc'
                      }}>Edit</button>
                    )}
                  </div>

                  <div>
                    {isLoggedIn && (
                      <button className="btn" onClick={() => handleDelete(book.id)} style={{
                        color: '#ef4444', background: 'transparent', border: 'none', cursor: 'pointer'
                      }}>Delete</button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 20 }}>
            <button className="btn" onClick={goPrev} disabled={!pageInfo.previous} style={{
              background: pageInfo.previous ? '#1e40af' : '#e6eefc', color: pageInfo.previous ? '#fff' : '#94a3b8', padding: '8px 12px', borderRadius: 8
            }}>Prev</button>
            <div className="small" style={{ alignSelf: 'center' }}>Page {pageInfo.current}</div>
            <button className="btn" onClick={goNext} disabled={!pageInfo.next} style={{
              background: pageInfo.next ? '#1e40af' : '#e6eefc', color: pageInfo.next ? '#fff' : '#94a3b8', padding: '8px 12px', borderRadius: 8
            }}>Next</button>
          </div>
        </>
      )}
    </div>
  )
}



