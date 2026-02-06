import { useState, useEffect } from 'react'
import { Check, X, Trash2, Star } from 'lucide-react'
import { adminAPI } from '../../utils/api'
import toast from 'react-hot-toast'

export default function Ratings() {
  const [ratings, setRatings] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    loadRatings()
  }, [filter])

  const loadRatings = async () => {
    try {
      const response = await adminAPI.getRatings({ status: filter === 'all' ? undefined : filter })
      setRatings(response.data.ratings)
    } catch (error) {
      toast.error('Failed to load ratings')
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (id) => {
    try {
      await adminAPI.approveRating(id)
      toast.success('Rating approved')
      loadRatings()
    } catch (error) {
      toast.error('Failed to approve rating')
    }
  }

  const handleReject = async (id) => {
    try {
      await adminAPI.rejectRating(id)
      toast.success('Rating rejected')
      loadRatings()
    } catch (error) {
      toast.error('Failed to reject rating')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this rating?')) return
    try {
      await adminAPI.deleteRating(id)
      toast.success('Rating deleted')
      loadRatings()
    } catch (error) {
      toast.error('Failed to delete rating')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Ratings</h1>
          <p className="text-slate-400">Manage customer ratings</p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg"
        >
          <option value="all">All Ratings</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
        </select>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton h-24 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="glass rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-800">
              <tr>
                <th className="px-6 py-4 text-left">Customer</th>
                <th className="px-6 py-4 text-left">Product</th>
                <th className="px-6 py-4 text-left">Rating</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {ratings.map((rating) => (
                <tr key={rating.id} className="hover:bg-slate-800/50">
                  <td className="px-6 py-4">{rating.customerName}</td>
                  <td className="px-6 py-4 text-slate-400">{rating.product?.name}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < rating.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'
                          }`}
                        />
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      rating.isApproved ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {rating.isApproved ? 'Approved' : 'Pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      {!rating.isApproved ? (
                        <button
                          onClick={() => handleApprove(rating.id)}
                          className="p-2 hover:bg-green-500/20 rounded-lg text-green-400"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleReject(rating.id)}
                          className="p-2 hover:bg-yellow-500/20 rounded-lg text-yellow-400"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(rating.id)}
                        className="p-2 hover:bg-red-500/20 rounded-lg text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
