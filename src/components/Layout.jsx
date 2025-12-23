import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Bell, LogOut, Menu, X, User, ChevronRight, LayoutDashboard, Calendar, Layers, Users } from 'lucide-react'
import logo from '../assets/mun.jpg'

const Layout = ({ children, userRole, onLogout }) => {
  const location = useLocation()
  const navigate = useNavigate()

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const notificationRef = useRef(null)

  // sample notifications data
  const notifications = [
    { id: 1, text: "New Exam Routine uploaded for 2nd Semester", time: "2 mins ago", unread: true },
    { id: 2, text: "Seat Plan updated for 5th Semester Room 302", time: "1 hour ago", unread: false },
    { id: 3, text: "New instructor assigned for Physics-2", time: "3 hours ago", unread: false },
  ]

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setSidebarOpen(true)
      else setSidebarOpen(false)
    }
    window.addEventListener('resize', handleResize)
    handleResize()
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const isActive = (path) => location.pathname === path

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/exam-routine', label: 'Exam Routine', icon: <Calendar size={20} /> },
    { path: '/question-sets', label: 'Manage Seat Plan', icon: <Layers size={20} /> },
    { path: '/assign', label: 'Assign', icon: <Users size={20} /> },
  ]

  const getPageTitle = () => {
    const current = menuItems.find(item => item.path === location.pathname)
    return current ? current.label : "Management System"
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex overflow-hidden font-sans text-gray-900">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-[#003049] shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex flex-col items-center flex-1">
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-3 shadow-lg overflow-hidden border-2 border-white/20">
              <img src={logo} alt="Logo" className="w-full h-full object-cover" />
            </div>
            <h2 className="text-white font-bold text-center text-xs leading-tight">
              Munshiganj Polytechnic Institute
            </h2>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-2 text-white/60 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => window.innerWidth < 1024 && setSidebarOpen(false)}
              className={`group flex items-center px-4 py-3.5 text-sm font-medium rounded-xl transition-all ${isActive(item.path) ? 'bg-blue-500 text-white shadow-lg' : 'text-blue-100/60 hover:bg-white/5 hover:text-white'
                }`}
            >
              <span className="mr-3">{item.icon}</span>
              <span className="flex-1">{item.label}</span>
              {isActive(item.path) && <ChevronRight size={14} className="text-white/50" />}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button onClick={onLogout} className="flex items-center w-full px-4 py-3 text-sm font-semibold text-red-300 hover:bg-red-500/10 rounded-xl transition-colors group">
            <LogOut size={18} className="mr-3 group-hover:-translate-x-1 transition-transform" />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        <header className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
          <div className="px-4 lg:px-8 py-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(true)} className="p-2 bg-gray-50 rounded-lg text-[#003049] lg:hidden">
                <Menu size={24} />
              </button>
              <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-[#003049]">
                Exam Management System
              </h1>

            </div>

            <div className="flex items-center gap-3 lg:gap-6">
              {/* NOTIFICATION DROPDOWN */}
              <div className="relative" ref={notificationRef}>
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className={`p-2.5 rounded-xl transition-all relative ${showNotifications ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
                >
                  <Bell size={22} />
                  <span className="absolute top-2 right-2.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-4 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden animate-in fade-in zoom-in duration-200">
                    <div className="p-4 bg-[#003049] text-white flex justify-between items-center">
                      <span className="font-bold text-sm">Notifications</span>
                      <span className="text-[10px] bg-blue-500 px-2 py-0.5 rounded-full">New Updates</span>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.map((n) => (
                        <div key={n.id} className="p-4 border-b border-gray-50 hover:bg-blue-50 transition cursor-pointer flex gap-3">
                          <div className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${n.unread ? 'bg-blue-500' : 'bg-gray-200'}`}></div>
                          <div>
                            <p className="text-sm text-gray-700 leading-snug">{n.text}</p>
                            <p className="text-[10px] text-gray-400 mt-1">{n.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button className="w-full py-3 text-xs font-bold text-blue-600 hover:bg-gray-50 transition border-t">View All Activity</button>
                  </div>
                )}
              </div>

              {/* PROFILE LINK */}
              <Link to="/profile" className="flex items-center gap-3 pl-6 border-l border-gray-100 group transition-all">
                <div className="text-right hidden md:block">
                  <p className="text-sm font-bold text-gray-800 leading-none group-hover:text-blue-600 transition-colors">AKIB</p>
                  <p className="text-[11px] text-gray-400 mt-1 font-semibold">Super Admin</p>
                </div>
                <div className="w-11 h-11 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md border-2 border-white group-hover:scale-105 transition-transform">
                  <User size={20} />
                </div>
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  )
}

export default Layout