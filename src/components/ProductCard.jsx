import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/cartSlice.js'

function ProductCard({ product }) {
  const dispatch = useDispatch()

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} />
        <h3>{product.title}</h3>
      </Link>
      <p className="price">${product.price}</p>
      <button className="btn" onClick={() => dispatch(addToCart(product))}>
        კალათაში დამატება
      </button>
    </div>
  )
}

export default ProductCard
