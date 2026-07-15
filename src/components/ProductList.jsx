import useFetch from '../hooks/useFetch.js'
import { PRODUCTS_URL } from '../api/products.js'
import ProductCard from './ProductCard.jsx'
import Loader from './Loader.jsx'

function ProductList() {
  const { data: products, loading, error } = useFetch(PRODUCTS_URL)

  if (loading) return <Loader />
  if (error) return <p className="error-text">შეცდომა: {error}</p>
  if (!products || products.length === 0) return <p>პროდუქტები ვერ მოიძებნა</p>

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductList
