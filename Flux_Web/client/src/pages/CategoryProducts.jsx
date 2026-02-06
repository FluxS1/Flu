import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { publicAPI } from '../utils/api'
import ProductCard from '../components/Products/ProductCard'
import toast from 'react-hot-toast'

export default function CategoryProducts() {
  const { slug } = useParams()
  const [category, setCategory] = useState(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    loadData()
  }, [slug, page])

  const loadData = async () => {
    setLoading(true)
    try {
      const [categoryRes, productsRes] = await Promise.all([
        publicAPI.getCategoryBySlug(slug),
        publicAPI.getProducts({ categorySlug: slug, page, limit: 12 })
      ])
      setCategory(categoryRes.data)
      setProducts(productsRes.data.products)
      setTotalPages(productsRes.data.pagination.totalPages)
    } catch (error) {
      toast.error('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-slate-400 mb-8">
          <Link to="/" className="hover:text-primary-400">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/categories" className="hover:text-primary-400">Categories</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-white">{category?.name}</span>
        </div>

        {category && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              {category.name}
            </h1>
            {category.description && (
              <p className="text-slate-400 max-w-2xl mx-auto">{category.description}</p>
            )}
          </motion.div>
        )}

        {/* Subcategories */}
        {category?.subcategories && category.subcategories.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Subcategories</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {category.subcategories.map((subcat) => (
                <Link
                  key={subcat.id}
                  to={`/category/${subcat.slug}`}
                  className="glass p-4 rounded-lg hover:bg-primary-500/20 transition-colors text-center"
                >
                  {subcat.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Products */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="skeleton h-96 rounded-xl" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-slate-400">No products found in this category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-4 mt-12">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 glass rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-500/20 transition-colors"
            >
              Previous
            </button>
            <span className="text-slate-400">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 glass rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-500/20 transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
