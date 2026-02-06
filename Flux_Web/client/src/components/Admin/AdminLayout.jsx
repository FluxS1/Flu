import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Package, FolderTree, Tag, Star, MessageSquare,
  Mail, Settings, FileText, Shield, Menu, X, LogOut
} from 'lucide-react'
import { useAdminStore } from '../../store/useStore'
import toast from 'react-hot-toast'

export default function AdminLayout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout } = useAdminStore()
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: FolderTree, label: 'Categories', path: '/admin/categories' },
    { icon: Package, label: 'Products', path: '/admin/products' },
    { icon: Tag, label: 'Discounts', path: '/admin/discounts' },
    { icon: Star, label: 'Ratings', path: '/admin/ratings' },
    { icon: MessageSquare, label: 'Reviews', path: '/admin/reviews' },
    { icon: Mail, label: 'Custom Requests', path: '/admin/custom-requests' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
    { icon: FileText, label: 'Activity Logs', path: '/admin/logs/activity' },
    { icon: Shield, label: 'Security Logs', path: '/admin/logs/security' },
  ]

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className="fixed left-0 top-0 h-full w-64 glass border-r border-slate-700 z-50 overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold gradient-text">Admin Panel</h2>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="lg:hidden p-2 hover:bg-slate-800 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-2">
                {menuItems.map((item) => {
                  const isActive = location.pathname === item.path
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white'
                          : 'hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
              </nav>

              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-3 px-4 py-3 mt-6 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${isSidebarOpen ? 'lg:ml-64' : 'ml-0'}`}>
        {/* Header */}
        <header className="glass border-b border-slate-700 sticky top-0 z-40">
          <div className="flex items-center justify-between p-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-800 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
            <Link to="/" className="text-sm text-slate-400 hover:text-primary-400">
              ← Back to Store
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
