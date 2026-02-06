import { useState, useEffect } from 'react'
import { Shield } from 'lucide-react'
import { adminAPI } from '../../utils/api'
import toast from 'react-hot-toast'

export default function SecurityLogs() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadLogs()
  }, [])

  const loadLogs = async () => {
    try {
      const response = await adminAPI.getSecurityLogs({ page: 1, limit: 100 })
      setLogs(response.data.logs)
    } catch (error) {
      toast.error('Failed to load logs')
    } finally {
      setLoading(false)
    }
  }

  const getSeverityColor = (severity) => {
    const colors = {
      INFO: 'text-blue-400',
      WARNING: 'text-yellow-400',
      ERROR: 'text-red-400',
      CRITICAL: 'text-red-600'
    }
    return colors[severity] || 'text-slate-400'
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Security Logs</h1>
        <p className="text-slate-400">Monitor security events</p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="skeleton h-16 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="glass rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-800">
              <tr>
                <th className="px-6 py-4 text-left">Event</th>
                <th className="px-6 py-4 text-left">Severity</th>
                <th className="px-6 py-4 text-left">IP Address</th>
                <th className="px-6 py-4 text-left">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-800/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <Shield className="w-4 h-4 text-primary-400" />
                      <span>{log.event}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={getSeverityColor(log.severity)}>
                      {log.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400">{log.ipAddress || 'N/A'}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {new Date(log.timestamp).toLocaleString()}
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
