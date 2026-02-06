import { useState, useEffect } from 'react'
import { Check, X, Trash2 } from 'lucide-react'
import { adminAPI } from '../../utils/api'
import toast from 'react-hot-toast'

export default function Reviews() {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    loadReviews()
  }, [filter])

  const loadReviews = async () => {
    try {
      const response = await adminAPI.getReviews({ status: filter === 'all' ? undefined : filter })
      setReviews(response.data.reviews)
    } catch (error) {
      toast.error('Failed to load reviews')
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (id) => {
    try {
      await adminAPI.approveReview(id)
      toast.success('Review approved')
      loadReviews()
    } catch (error) {
      toast.error('Failed to approve review')
    }
  }

  const handleReject = async (id) => {
    try {
      await adminAPI.rejectReview(id)
      toast.success('Review rejected')
      loadReviews()
    } catch (error) {
      toast.error('Failed to reject review')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this review?')) return
    try {
      await adminAPI.deleteReview(id)
      toast.success('Review deleted')
      loadReviews()
    } catch (error) {
      toast.error('Failed to delete review')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Reviews</h1>
          <p className="text-slate-400">Manage customer reviews</p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg"
        >
          <option value="all">All Reviews</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
        </select>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton h-32 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="glass rounded-xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold mb-1">{review.customerName}</h3>
                  <p className="text-sm text-slate-400">{review.product?.name}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${
                  review.isApproved ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {review.isApproved ? 'Approved' : 'Pending'}
                </span>
              </div>
              {review.title && <h4 className="font-medium mb-2">{review.title}</h4>}
              <p className="text-slate-300 mb-4">{review.content}</p>
              <div className="flex items-center space-x-2">
                {!review.isApproved && (
                  <button
                    onClick={() => handleApprove(review.id)}
                    className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 flex items-center space-x-2"
                  >
                    <Check className="w-4 h-4" />
                    <span>Approve</span>
                  </button>
                )}
                {review.isApproved && (
                  <button
                    onClick={() => handleReject(review.id)}
                    className="px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-lg hover:bg-yellow-500/30 flex items-center space-x-2"
                  >
                    <X className="w-4 h-4" />
                    <span>Unapprove</span>
                  </button>
                )}
                <button
                  onClick={() => handleDelete(review.id)}
                  className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 flex items-center space-x-2"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
