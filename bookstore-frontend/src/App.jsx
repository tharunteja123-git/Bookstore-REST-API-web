/*import React from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import BookList from './components/BookList'
import BookDetail from './components/BookDetail'
import BookForm from './components/BookForm'
import Login from './components/login'
import PrivateRoute from './components/PrivateRoute'

export default function App() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("access"); // check JWT

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login");
  };

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <header style={{ marginBottom: 20 }}>
        <h1>Bookstore</h1>
        <nav>
          <Link to="/" style={{ marginRight: 10 }}>Books</Link>
          <Link to="/create" style={{ marginRight: 10 }}>Add Book</Link>

          {!isLoggedIn ? (
            <Link to="/login">Login</Link>
          ) : (
            <button onClick={handleLogout} style={{ marginLeft: 10 }}>
              Logout
            </button>
          )}
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/login" element={<Login />} />

          {}
          <Route path="/create" element={<PrivateRoute><BookForm /></PrivateRoute>} />
          <Route path="/edit/:id" element={<PrivateRoute><BookForm edit /></PrivateRoute>} />
        </Routes>
      </main>
    </div>
  )
}*/
import React from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import BookList from './components/BookList'
import BookDetail from './components/BookDetail'
import BookForm from './components/BookForm'
import Login from './components/login'
import PrivateRoute from './components/PrivateRoute'
import Navbar from './components/Navbar'
import NotFound from './components/NotFound'
import Footer from './components/Footer'
import Register from './components/Register'




export default function App() {
  const navigate = useNavigate()
  const access = localStorage.getItem('access_token')
  const isLoggedIn = !!access
  const username = localStorage.getItem('username') || ''

  const handleLogout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('username')
    navigate('/login')
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="app-title">
          <h1>Bookstore</h1>
          <div className="small" style={{ marginLeft: 8 }}>Manage your inventory</div>
        </div>

        <nav className="nav-links" aria-label="Main navigation">
          <Link to="/">Books</Link>
          <Link to="/create">Add Book</Link>

          {!isLoggedIn ? (
            <Link to="/login">Login</Link>
          ) : (
            <>
              <div className="small" style={{ marginRight: 8 }}>Hi, {username}</div>
              <button className="btn" onClick={handleLogout}>Logout</button>
            </>
          )}
        </nav>
      </header>

      <main>
        <div className="card">
          <Routes>
            <Route path="/" element={<BookList />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<NotFound />} />


            {/* Protected Routes */}
            <Route path="/create" element={<PrivateRoute><BookForm /></PrivateRoute>} />
            <Route path="/edit/:id" element={<PrivateRoute><BookForm edit /></PrivateRoute>} />
          </Routes>
        </div>

        <div className="footer">
          Built with — Bookstore Demo
        </div>
      </main>
    </div>
  )
}

