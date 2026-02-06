import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, Tag } from 'lucide-react'

export default function ProductCard({ product }) {
  const finalPrice = product.discount?.isActive 
    ? product.discount.type === 'PERCENTAGE'
      ? product.price * (1 - product.discount.value / 100)
      : product.price - product.discount.value
    : product.price

  const hasDiscount = product.discount?.isActive && finalPrice < product.price

  return (
    <Link to={`/product/${product.slug}`}>
      <motion.div
        whileHover={{ y: -8 }}
        className="glass rounded-xl overflow-hidden card-hover group"
      >
        {/* Image */}
        <div className="relative h-48 overflow-hidden bg-slate-800">
          {product.images?.[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Tag className="w-16 h-16 text-slate-600" />
            </div>
          )}
          
          {/* Discount Badge */}
          {hasDiscount && (
            <div className="absolute top-3 right-3 px-3 py-1 bg-accent-500 rounded-full text-xs font-bold">
              SALE
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Category */}
          {product.category && (
            <span className="text-xs text-primary-400 font-medium">
              {product.category.name}
            </span>
          )}

          {/* Title */}
          <h3 className="font-semibold text-lg mt-2 mb-2 line-clamp-2 group-hover:text-primary-400 transition-colors">
            {product.name}
          </h3>

          {/* Short Description */}
          {product.shortDescription && (
            <p className="text-sm text-slate-400 line-clamp-2 mb-3">
              {product.shortDescription}
            </p>
          )}

          {/* Features */}
          {product.features && product.features.length > 0 && (
            <ul className="space-y-1 mb-4">
              {product.features.slice(0, 2).map((feature, index) => (
                <li key={index} className="text-xs text-slate-400 flex items-start">
                  <span className="text-primary-400 mr-2">•</span>
                  <span className="line-clamp-1">{feature}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Rating */}
          {product.averageRating > 0 && (
            <div className="flex items-center space-x-2 mb-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.averageRating)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-slate-600'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-slate-400">
                ({product.ratingsCount || 0})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold gradient-text">
                ${finalPrice.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-sm text-slate-500 line-through">
                  ${parseFloat(product.price).toFixed(2)}
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
