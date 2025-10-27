import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// helper to get/set tokens
const getAccess = () => localStorage.getItem('access_token')
const getRefresh = () => localStorage.getItem('refresh_token')
const setTokens = (access, refresh) => {
  if (access) localStorage.setItem('access_token', access)
  if (refresh) localStorage.setItem('refresh_token', refresh)
}
const clearTokens = () => {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
}

// Attach access token to requests
api.interceptors.request.use((config) => {
  const token = getAccess()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
}, (err) => Promise.reject(err))

// Response interceptor: on 401 try refresh once
let isRefreshing = false
let failedQueue = []

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) prom.reject(error)
    else prom.resolve(token)
  })
  failedQueue = []
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    // if no response or not 401, reject
    if (!error.response) return Promise.reject(error)
    if (error.response.status !== 401) return Promise.reject(error.response.data || error)

    // avoid infinite loop
    if (originalRequest._retry) return Promise.reject(error.response.data || error)

    // mark as retry
    originalRequest._retry = true

    if (isRefreshing) {
      // queue the request until refresh finished
      return new Promise(function(resolve, reject) {
        failedQueue.push({ resolve, reject })
      }).then((token) => {
        originalRequest.headers.Authorization = 'Bearer ' + token
        return api(originalRequest)
      }).catch(err => Promise.reject(err))
    }

    isRefreshing = true
    const refreshToken = getRefresh()
    if (!refreshToken) {
      clearTokens()
      isRefreshing = false
      return Promise.reject(error.response.data || error)
    }

    try {
      const resp = await axios.post(`${API_BASE}/auth/refresh/`, { refresh: refreshToken }, {
        headers: { 'Content-Type': 'application/json' }
      })
      const newAccess = resp.data.access
      // optionally update refresh if returned (SimpleJWT may not return refresh)
      setTokens(newAccess, refreshToken)
      api.defaults.headers.common.Authorization = `Bearer ${newAccess}`
      processQueue(null, newAccess)
      isRefreshing = false
      // retry original request with new token
      originalRequest.headers.Authorization = `Bearer ${newAccess}`
      return api(originalRequest)
    } catch (err) {
      processQueue(err, null)
      clearTokens()
      isRefreshing = false
      // optional: redirect to login page
      window.location.href = '/login'
      return Promise.reject(err)
    }
  }
)

export default api
export { getAccess, getRefresh, setTokens, clearTokens }
