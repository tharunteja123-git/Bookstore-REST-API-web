import React from 'react'
import { Navigate } from 'react-router-dom'

const isAuthenticated = () => !!localStorage.getItem('access_token')

export default function PrivateRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />
}
