import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, X } from 'lucide-react'
import toast from 'react-hot-toast'
import { adminAPI } from '../../utils/api'
import { useAdminStore } from '../../store/useStore'

export default function AdminTrigger() {
  const navigate = useNavigate()
  const { setAuth } = useAdminStore()
  const [showModal, setShowModal] = useState(false)
  const [accessCode, setAccessCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [clicks, setClicks] = useState(0)
  const [hoverStart, setHoverStart] = useState(null)
  const clickTimeoutRef = useRef(null)
  const hoverTimeoutRef = useRef(null)
  const longPressTimeoutRef = useRef(null)
  const longPressStartRef = useRef(null)

  // Handle single click
  const handleClick = () => {
    setShowModal(true)
  }

  // Handle triple click
  const handleTripleClick = () => {
    setClicks(prev => prev + 1)
    
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current)
    }
    
    clickTimeoutRef.current = setTimeout(() => {
      setClicks(0)
    }, 1000)
  }

  useEffect(() => {
    if (clicks === 3) {
      setShowModal(true)
      setClicks(0)
    }
  }, [clicks])

  // Handle mouse hover (2 seconds)
  const handleMouseEnter = () => {
    setHoverStart(Date.now())
    hoverTimeoutRef.current = setTimeout(() => {
      setShowModal(true)
      setHoverStart(null)
    }, 2000)
  }

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
    }
    setHoverStart(null)
  }

  // Handle long press (mobile)
  const handleTouchStart = () => {
    longPressStartRef.current = Date.now()
    longPressTimeoutRef.current = setTimeout(() => {
      setShowModal(true)
    }, 1000)
  }

  const handleTouchEnd = () => {
    if (longPressTimeoutRef.current) {
      clearTimeout(longPressTimeoutRef.current)
    }
    
    // Also check if it was a quick tap (single click alternative)
    const pressDuration = Date.now() - longPressStartRef.current
    if (pressDuration < 200) {
      handleClick()
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!accessCode.trim()) {
      toast.error('Please enter access code')
      return
    }

    setLoading(true)
    try {
      const response = await adminAPI.verifyAccessCode(accessCode)
      localStorage.setItem('adminToken', response.data.token)
      setAuth(response.data.token)
      toast.success('Access granted! Redirecting to admin panel...')
      setShowModal(false)
      setAccessCode('')
      setTimeout(() => {
        navigate('/admin')
      }, 500)
    } catch (error) {
      toast.error(error.message || 'Invalid access code')
    } finally {
      setLoading(false)
    }
  }

  // Cleanup timeouts
  useEffect(() => {
    return () => {
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current)
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
      if (longPressTimeoutRef.current) clearTimeout(longPressTimeoutRef.current)
    }
  }, [])

  return (
    <>
      {/* Hidden Trigger - Bottom Left Corner */}
      <div
        onClick={handleClick}
        onDoubleClick={handleTripleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="fixed bottom-4 left-4 w-8 h-8 cursor-pointer z-50 opacity-0 hover:opacity-10 transition-opacity"
        style={{ 
          background: 'transparent',
          touchAction: 'none'
        }}
        title="Admin Access"
      />

      {/* Access Code Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass rounded-2xl p-8 w-full max-w-md relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-2 hover:bg-slate-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Lock Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center">
                  <Lock className="w-8 h-8" />
                </div>
              </div>

              <h2 className="text-2xl font-bold text-center mb-2">Admin Access</h2>
              <p className="text-slate-400 text-center mb-6">Enter your access code to continue</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="password"
                    value={accessCode}
                    onChange={(e) => setAccessCode(e.target.value)}
                    placeholder="Enter access code"
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-primary-500 transition-colors text-center tracking-wider"
                    autoFocus
                    disabled={loading}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Verifying...</span>
                    </span>
                  ) : (
                    'Verify Access'
                  )}
                </button>
              </form>

              <p className="text-xs text-slate-500 text-center mt-6">
                Unauthorized access attempts are logged and monitored
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
