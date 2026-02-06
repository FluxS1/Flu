import { useState, useEffect } from 'react'
import { Mail } from 'lucide-react'
import { adminAPI } from '../../utils/api'
import toast from 'react-hot-toast'

export default function CustomRequests() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadRequests()
  }, [])

  const loadRequests = async () => {
    try {
      const response = await adminAPI.getCustomRequests({})
      setRequests(response.data.requests)
    } catch (error) {
      toast.error('Failed to load requests')
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id, status) => {
    try {
      await adminAPI.updateCustomRequest(id, { status })
      toast.success('Status updated')
      loadRequests()
    } catch (error) {
      toast.error('Failed to update status')
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Custom Requests</h1>
        <p className="text-slate-400">Manage customer custom requests</p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton h-32 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((request) => (
            <div key={request.id} className="glass rounded-xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-primary-400 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">{request.subject}</h3>
                    <p className="text-sm text-slate-400">{request.customerName} • {request.customerEmail}</p>
                  </div>
                </div>
                <select
                  value={request.status}
                  onChange={(e) => updateStatus(request.id, e.target.value)}
                  className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-lg text-sm"
                >
                  <option value="PENDING">Pending</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="REJECTED">Rejected</option>
                </select>
              </div>
              <p className="text-slate-300 mb-4">{request.description}</p>
              {(request.telegram || request.instagram) && (
                <div className="text-sm text-slate-400">
                  {request.telegram && <span>Telegram: {request.telegram}</span>}
                  {request.instagram && <span className="ml-4">Instagram: {request.instagram}</span>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
