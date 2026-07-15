import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, clearCart } from '../store/cartSlice.js'

function Cart() {
  const items = useSelector((state) => state.cart.items)
  const dispatch = useDispatch()

  
  
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  
  
  if (items.length === 0) {
    return (
      <div className="section fade-in">
        
        <h2>კალათა</h2>
        
        <p>კალათა ცარიელია</p>
      
      </div>
    )
  }

  return (
    <div className="section fade-in">
      <h2>კალათა</h2>
       {items.map((item) => (
        <div className="cart-item" key={item.id}>
          <span>{item.title}</span>
          
          <span>

            {item.quantity} x ${item.price}
          </span>
          
          <button className="btn" onClick={() => dispatch(removeFromCart(item.id))}>
            წაშლა
          </button>
        </div>
      ))}
      <h3>ჯამი: ${total.toFixed(2)}</h3>
      <button className="btn" onClick={() => dispatch(clearCart())} style={{ marginTop: '10px' }}>
        კალათის გასუფთავება
      </button>
    </div>
  )
}

export default Cart
