import { useState, useEffect } from 'react'
import { Plus, Tag } from 'lucide-react'
import { adminAPI } from '../../utils/api'
import toast from 'react-hot-toast'

export default function Discounts() {
  const [discounts, setDiscounts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDiscounts()
  }, [])

  const loadDiscounts = async () => {
    try {
      const response = await adminAPI.getDiscounts()
      setDiscounts(response.data)
    } catch (error) {
      toast.error('Failed to load discounts')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Discounts</h1>
          <p className="text-slate-400">Manage discounts and promotions</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Add Discount</span>
        </button>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton h-20 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="glass rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-800">
              <tr>
                <th className="px-6 py-4 text-left">Name</th>
                <th className="px-6 py-4 text-left">Type</th>
                <th className="px-6 py-4 text-left">Value</th>
                <th className="px-6 py-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {discounts.map((discount) => (
                <tr key={discount.id} className="hover:bg-slate-800/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <Tag className="w-5 h-5 text-accent-400" />
                      <span>{discount.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">{discount.type}</td>
                  <td className="px-6 py-4">{discount.value}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      discount.isActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {discount.isActive ? 'Active' : 'Inactive'}
                    </span>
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
