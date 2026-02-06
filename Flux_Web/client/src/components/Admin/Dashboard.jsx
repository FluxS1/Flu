import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Package, FolderTree, Star, MessageSquare, Mail, TrendingUp } from 'lucide-react'
import { adminAPI } from '../../utils/api'
import toast from 'react-hot-toast'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      const response = await adminAPI.getDashboardStats()
      setStats(response.data)
    } catch (error) {
      toast.error('Failed to load dashboard stats')
    } finally {
      setLoading(false)
    }
  }

  const statCards = stats ? [
    {
      icon: Package,
      label: 'Total Products',
      value: stats.products.total,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: FolderTree,
      label: 'Total Categories',
      value: stats.categories.total,
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Star,
      label: 'Pending Ratings',
      value: stats.ratings.pending,
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: MessageSquare,
      label: 'Pending Reviews',
      value: stats.reviews.pending,
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Mail,
      label: 'Pending Requests',
      value: stats.customRequests.pending,
      color: 'from-red-500 to-pink-500'
    },
  ] : []

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="skeleton h-32 rounded-xl" />
        ))}
      </div>
    )
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-slate-400">Overview of your store</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-xl p-6 relative overflow-hidden group"
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${card.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${card.color}`}>
                  <card.icon className="w-6 h-6" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <p className="text-slate-400 text-sm mb-1">{card.label}</p>
              <p className="text-3xl font-bold">{card.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass rounded-xl p-6 mt-8"
      >
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 hover:bg-primary-500/20 rounded-lg transition-colors text-left">
            <Package className="w-6 h-6 mb-2 text-primary-400" />
            <p className="font-semibold">Add Product</p>
            <p className="text-sm text-slate-400">Create a new product</p>
          </button>
          <button className="p-4 hover:bg-purple-500/20 rounded-lg transition-colors text-left">
            <FolderTree className="w-6 h-6 mb-2 text-purple-400" />
            <p className="font-semibold">Add Category</p>
            <p className="text-sm text-slate-400">Create a new category</p>
          </button>
          <button className="p-4 hover:bg-green-500/20 rounded-lg transition-colors text-left">
            <Star className="w-6 h-6 mb-2 text-green-400" />
            <p className="font-semibold">Review Ratings</p>
            <p className="text-sm text-slate-400">Approve pending ratings</p>
          </button>
        </div>
      </motion.div>
    </div>
  )
}
