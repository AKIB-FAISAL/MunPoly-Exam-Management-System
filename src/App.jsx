import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Assign from './pages/Assign'
import ExamRoutine from './pages/ExamRoutine'
import ManageSetPlane from './pages/ManageSetPlane'
import Profile from './pages/Profile'
import UserProfile from './pages/UserProfile'

const App = () => {
  const [user, setUser] = useState(null)

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) setUser(JSON.parse(storedUser))
  }, [])

  const handleLogin = (role) => {
    const userData = { name: 'Wilson', role }
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <Router>
      <Routes>
        {/* Login Page */}
        <Route
          path="/login"
          element={user ? <Navigate to="/dashboard" /> : <Profile onLogin={handleLogin} />}
        />

        {/* Protected Routes */}
        <Route
          path="/*"
          element={
            user ? (
              <Layout userRole={user.role} onLogout={handleLogout}>
                <Routes>
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="assign" element={<Assign />} />
                  <Route path="exam-routine" element={<ExamRoutine />} />
                  <Route path="question-sets" element={<ManageSetPlane />} />
                  <Route path="profile" element={<UserProfile />} />
                  <Route path="*" element={<Navigate to="dashboard" />} />
                </Routes>
              </Layout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </Router>
  )
}

export default App
