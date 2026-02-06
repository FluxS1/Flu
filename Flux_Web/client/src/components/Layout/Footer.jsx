import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, Mail, MessageCircle, Instagram } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="glass border-t border-slate-700 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <ShoppingBag className="w-8 h-8 text-primary-400" />
              <span className="text-2xl font-display font-bold gradient-text">Flux Store</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your premium destination for products, digital items, courses, tools, and professional services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/products" className="footer-link">Products</Link></li>
              <li><Link to="/categories" className="footer-link">Categories</Link></li>
              <li><Link to="/custom-request" className="footer-link">Custom Request</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <a 
                  href="https://t.me/Flux_s" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="footer-link flex items-center space-x-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Technical Support</span>
                </a>
              </li>
              <li>
                <Link to="/custom-request" className="footer-link">Custom Solutions</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.1, rotate: 5 }}
                href="https://t.me/Flux_s"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center hover:shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, rotate: 5 }}
                href="https://instagram.com/flux__store"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-to-r from-accent-500 to-primary-500 flex items-center justify-center hover:shadow-lg transition-all"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-700 text-center">
          <p className="text-slate-400 text-sm">
            © {currentYear} Flux Store. All rights reserved.
          </p>
        </div>
      </div>

      <style>{`
        .footer-link {
          @apply text-slate-400 hover:text-primary-400 transition-colors text-sm;
        }
      `}</style>
    </footer>
  )
}
