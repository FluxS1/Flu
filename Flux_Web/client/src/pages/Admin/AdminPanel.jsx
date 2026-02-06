import { useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { useAdminStore } from '../../store/useStore'
import AdminLayout from '../../components/Admin/AdminLayout'
import Dashboard from '../../components/Admin/Dashboard'
import Categories from '../../components/Admin/Categories'
import Products from '../../components/Admin/Products'
import Discounts from '../../components/Admin/Discounts'
import Reviews from '../../components/Admin/Reviews'
import Ratings from '../../components/Admin/Ratings'
import CustomRequests from '../../components/Admin/CustomRequests'
import Settings from '../../components/Admin/Settings'
import ActivityLogs from '../../components/Admin/ActivityLogs'
import SecurityLogs from '../../components/Admin/SecurityLogs'

export default function AdminPanel() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAdminStore()

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (!token) {
      navigate('/')
    }
  }, [navigate])

  if (!isAuthenticated && !localStorage.getItem('adminToken')) {
    return <Navigate to="/" replace />
  }

  return (
    <AdminLayout>
      <Routes>
        <Route index element={<Dashboard />} />
        <Route path="categories" element={<Categories />} />
        <Route path="products" element={<Products />} />
        <Route path="discounts" element={<Discounts />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="ratings" element={<Ratings />} />
        <Route path="custom-requests" element={<CustomRequests />} />
        <Route path="settings" element={<Settings />} />
        <Route path="logs/activity" element={<ActivityLogs />} />
        <Route path="logs/security" element={<SecurityLogs />} />
      </Routes>
    </AdminLayout>
  )
}
