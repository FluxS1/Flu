import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, ShoppingBag, Zap, Shield, Star } from 'lucide-react'
import { publicAPI } from '../utils/api'
import ProductCard from '../components/Products/ProductCard'
import CategoryCard from '../components/Categories/CategoryCard'
import toast from 'react-hot-toast'

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        publicAPI.getFeaturedProducts(8),
        publicAPI.getMainCategories()
      ])
      setFeaturedProducts(productsRes.data)
      setCategories(categoriesRes.data)
    } catch (error) {
      toast.error('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-slate-900/40 to-accent-900/20" />
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary-400/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [1, 2, 1],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center space-x-2 px-4 py-2 glass rounded-full mb-6"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="w-4 h-4 text-primary-400" />
                <span className="text-sm font-medium">Welcome to Flux Store</span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
                Your Premium
                <span className="block gradient-text">E-Commerce Destination</span>
              </h1>

              <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
                Discover amazing products, digital items, courses, tools, and professional services all in one place
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/products">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-glow px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg font-semibold flex items-center space-x-2"
                  >
                    <span>Explore Products</span>
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
                <Link to="/custom-request">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 glass rounded-lg font-semibold border border-primary-500/30 hover:border-primary-500 transition-colors"
                  >
                    Custom Solutions
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20"
            >
              {[
                { icon: Zap, title: 'Fast & Reliable', desc: 'Quick delivery and support' },
                { icon: Shield, title: 'Secure', desc: 'Your data is protected' },
                { icon: Star, title: 'Quality', desc: 'Premium products & services' }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  className="glass p-6 rounded-xl"
                >
                  <feature.icon className="w-8 h-8 text-primary-400 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-400">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-display font-bold mb-4">Browse Categories</h2>
          <p className="text-slate-400">Explore our diverse range of categories</p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton h-48 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.slice(0, 8).map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <CategoryCard category={category} />
              </motion.div>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link to="/categories">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-6 py-3 glass rounded-lg font-semibold hover:bg-primary-500/20 transition-colors"
            >
              View All Categories
            </motion.button>
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-display font-bold mb-4">Featured Products</h2>
          <p className="text-slate-400">Handpicked selections just for you</p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="skeleton h-96 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link to="/products">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg font-semibold btn-glow"
            >
              View All Products
            </motion.button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-accent-500/10" />
          <div className="relative z-10">
            <h2 className="text-4xl font-display font-bold mb-4">Need Something Custom?</h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
              Can't find what you're looking for? Submit a custom request and we'll create a tailored solution just for you.
            </p>
            <Link to="/custom-request">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg font-semibold btn-glow"
              >
                Request Custom Solution
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
