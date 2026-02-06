import { motion, AnimatePresence } from 'framer-motion'
import { X, MessageCircle } from 'lucide-react'
import { FaInstagram, FaTelegram } from 'react-icons/fa'

export default function BuyModal({ isOpen, onClose, product }) {
  if (!isOpen) return null

  const telegramUrl = import.meta.env.VITE_TELEGRAM_CONTACT || 'https://t.me/Flux_s'
  const instagramUrl = import.meta.env.VITE_INSTAGRAM_CONTACT || 'https://instagram.com/flux__store'

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="glass rounded-2xl p-8 w-full max-w-md relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-slate-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mb-4">
                <MessageCircle className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Contact Us to Buy</h2>
              <p className="text-slate-400">
                Interested in <span className="text-primary-400 font-semibold">{product?.name}</span>?
              </p>
              <p className="text-slate-400 mt-2">Reach out through:</p>
            </div>

            <div className="space-y-4">
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-3 w-full py-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg hover:shadow-lg transition-all group"
              >
                <FaTelegram className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="font-semibold">Contact via Telegram</span>
              </a>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-3 w-full py-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg hover:shadow-lg transition-all group"
              >
                <FaInstagram className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="font-semibold">Contact via Instagram</span>
              </a>
            </div>

            <p className="text-xs text-slate-500 text-center mt-6">
              Our team will respond to your inquiry as soon as possible
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
