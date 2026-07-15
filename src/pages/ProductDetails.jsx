import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import useFetch from '../hooks/useFetch.js'
import { getProductUrl } from '../api/products.js'
import { addToCart } from '../store/cartSlice.js'
import Loader from '../components/Loader.jsx'

function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { data: product, loading, error } = useFetch(getProductUrl(id))

  if (loading) return <Loader />
  if (error) return <p className="error-text">შეცდომა: {error}</p>
  if (!product) return null

  return (
    <div className="fade-in section">
      <button className="btn" onClick={() => navigate(-1)}>
        უკან
      </button>
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginTop: '16px' }}>
        <img src={product.image} alt={product.title} style={{ maxWidth: '260px' }} />
        <div>
          <h2>{product.title}</h2>
          <p className="price">${product.price}</p>
          <p>{product.description}</p>
          <button className="btn" onClick={() => dispatch(addToCart(product))} style={{ marginTop: '16px' }}>
            კალათაში დამატება
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
