import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Folder, ChevronRight } from 'lucide-react'

export default function CategoryCard({ category }) {
  return (
    <Link to={`/category/${category.slug}`}>
      <motion.div
        whileHover={{ y: -8 }}
        className="glass rounded-xl p-6 card-hover group relative overflow-hidden"
      >
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="relative z-10">
          {/* Icon */}
          <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mb-4">
            <Folder className="w-6 h-6" />
          </div>

          {/* Name */}
          <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-400 transition-colors">
            {category.name}
          </h3>

          {/* Description */}
          {category.description && (
            <p className="text-sm text-slate-400 mb-4 line-clamp-2">
              {category.description}
            </p>
          )}

          {/* Stats */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">
              {category._count?.products || 0} products
              {category._count?.subcategories > 0 && (
                <span className="ml-2">• {category._count.subcategories} subcategories</span>
              )}
            </span>
            <ChevronRight className="w-5 h-5 text-primary-400 group-hover:translate-x-2 transition-transform" />
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
