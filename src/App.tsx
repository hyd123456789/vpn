import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Sidebar from '@/components/Sidebar'
import Home from '@/pages/Home'
import Courses from '@/pages/Courses'
import CourseDetail from '@/pages/CourseDetail'
import Vocabulary from '@/pages/Vocabulary'
import Grammar from '@/pages/Grammar'
import Speaking from '@/pages/Speaking'
import Listening from '@/pages/Listening'
import Progress from '@/pages/Progress'
import Recommendations from '@/pages/Recommendations'
import Community from '@/pages/Community'
import PostDetail from '@/pages/PostDetail'
import Achievements from '@/pages/Achievements'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import Profile from '@/pages/Profile'

function App() {
  const location = useLocation()
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'

  if (isAuthPage) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-500 via-blue-600 to-accent-orange">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <main className="ml-64 min-h-screen">
        <div className="max-w-7xl mx-auto p-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/learn/vocabulary" element={<Vocabulary />} />
            <Route path="/learn/grammar" element={<Grammar />} />
            <Route path="/learn/speaking" element={<Speaking />} />
            <Route path="/learn/listening" element={<Listening />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/recommendations" element={<Recommendations />} />
            <Route path="/community" element={<Community />} />
            <Route path="/community/posts/:id" element={<PostDetail />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

export default App
