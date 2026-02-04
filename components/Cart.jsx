import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart } from '../features/cart/cartSlice'

const Cart = () => {
  const { items, totalQuantity, totalPrice } = useSelector(
    state => state.cart
  )
  const dispatch = useDispatch()

  return (
    <div className="cart">
      <h2>Cart</h2>
      <p>Total Items: {totalQuantity}</p>
      <p>Total Price: ₹{totalPrice}</p>

      {items.map(item => (
        <div key={item.id} className="cart-item">
          <span>
            {item.name} (x{item.quantity})
          </span>

          {/* ✅ THIS IS IMPORTANT */}
          <button
            onClick={() => dispatch(removeFromCart(item.id))}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  )
}

export default Cart
