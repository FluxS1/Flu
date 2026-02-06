import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, ChevronRight, ShoppingCart, Eye, Tag } from 'lucide-react'
import { publicAPI } from '../utils/api'
import BuyModal from '../components/Products/BuyModal'
import toast from 'react-hot-toast'

export default function ProductDetails() {
  const { slug } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showBuyModal, setShowBuyModal] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    loadProduct()
  }, [slug])

  const loadProduct = async () => {
    setLoading(true)
    try {
      const response = await publicAPI.getProductBySlug(slug)
      setProduct(response.data)
      await publicAPI.incrementViewCount(response.data.id)
    } catch (error) {
      toast.error('Product not found')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="skeleton h-96 rounded-xl" />
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-32 pb-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link to="/products" className="text-primary-400 hover:underline">
            Back to products
          </Link>
        </div>
      </div>
    )
  }

  const finalPrice = product.discount?.isActive 
    ? product.discount.type === 'PERCENTAGE'
      ? product.price * (1 - product.discount.value / 100)
      : product.price - product.discount.value
    : product.price

  const hasDiscount = product.discount?.isActive && finalPrice < product.price

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-slate-400 mb-8">
          <Link to="/" className="hover:text-primary-400">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/products" className="hover:text-primary-400">Products</Link>
          <ChevronRight className="w-4 h-4" />
          {product.category && (
            <>
              <Link to={`/category/${product.category.slug}`} className="hover:text-primary-400">
                {product.category.name}
              </Link>
              <ChevronRight className="w-4 h-4" />
            </>
          )}
          <span className="text-white">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="glass rounded-2xl overflow-hidden mb-4">
              {product.images && product.images.length > 0 ? (
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-96 object-cover"
                />
              ) : (
                <div className="w-full h-96 flex items-center justify-center bg-slate-800">
                  <Tag className="w-24 h-24 text-slate-600" />
                </div>
              )}
            </div>
            
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`glass rounded-lg overflow-hidden ${
                      selectedImage === index ? 'ring-2 ring-primary-500' : ''
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-20 object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {hasDiscount && (
              <div className="inline-block px-3 py-1 bg-accent-500 rounded-full text-sm font-bold mb-4">
                SALE
              </div>
            )}

            <h1 className="text-4xl font-display font-bold mb-4">{product.name}</h1>

            {/* Rating & Views */}
            <div className="flex items-center space-x-6 mb-6">
              {product.averageRating > 0 && (
                <div className="flex items-center space-x-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(product.averageRating)
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-slate-600'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-slate-400">
                    {product.averageRating.toFixed(1)} ({product.ratingsCount} reviews)
                  </span>
                </div>
              )}
              <div className="flex items-center space-x-2 text-slate-400">
                <Eye className="w-5 h-5" />
                <span>{product.viewCount} views</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline space-x-4 mb-8">
              <span className="text-4xl font-bold gradient-text">
                ${finalPrice.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-xl text-slate-500 line-through">
                  ${parseFloat(product.price).toFixed(2)}
                </span>
              )}
            </div>

            {/* Short Description */}
            {product.shortDescription && (
              <p className="text-lg text-slate-300 mb-6">{product.shortDescription}</p>
            )}

            {/* Buy Button */}
            <button
              onClick={() => setShowBuyModal(true)}
              className="w-full py-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl font-semibold text-lg btn-glow flex items-center justify-center space-x-2 mb-8"
            >
              <ShoppingCart className="w-6 h-6" />
              <span>Buy Now</span>
            </button>

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div className="glass rounded-xl p-6 mb-6">
                <h3 className="text-xl font-semibold mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <span className="text-primary-400 mt-1">✓</span>
                      <span className="text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tags */}
            {product.tags && product.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag, index) => (
                  <span key={index} className="px-3 py-1 bg-slate-800 rounded-full text-sm">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Full Description */}
        {product.fullDescription && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-xl p-8 mt-12"
          >
            <h2 className="text-2xl font-bold mb-6">Product Description</h2>
            <div className="prose prose-invert max-w-none">
              <p className="text-slate-300 whitespace-pre-wrap">{product.fullDescription}</p>
            </div>
          </motion.div>
        )}

        {/* Reviews */}
        {product.reviews && product.reviews.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-xl p-8 mt-8"
          >
            <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
            <div className="space-y-6">
              {product.reviews.map((review) => (
                <div key={review.id} className="border-b border-slate-700 pb-6 last:border-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">{review.customerName}</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-slate-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  {review.title && (
                    <h4 className="font-medium mb-2">{review.title}</h4>
                  )}
                  <p className="text-slate-400">{review.content}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <BuyModal
        isOpen={showBuyModal}
        onClose={() => setShowBuyModal(false)}
        product={product}
      />
    </div>
  )
}
