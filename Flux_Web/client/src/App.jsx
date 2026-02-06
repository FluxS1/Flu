import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Categories from './pages/Categories'
import CategoryProducts from './pages/CategoryProducts'
import Search from './pages/Search'
import CustomRequest from './pages/CustomRequest'
import AdminPanel from './pages/Admin/AdminPanel'
import NotFound from './pages/NotFound'
import AdminTrigger from './components/Admin/AdminTrigger'

function App() {
  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="product/:slug" element={<ProductDetails />} />
          <Route path="categories" element={<Categories />} />
          <Route path="category/:slug" element={<CategoryProducts />} />
          <Route path="search" element={<Search />} />
          <Route path="custom-request" element={<CustomRequest />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/*" element={<AdminPanel />} />
      </Routes>

      {/* Hidden Admin Trigger */}
      <AdminTrigger />
    </>
  )
}

export default App
