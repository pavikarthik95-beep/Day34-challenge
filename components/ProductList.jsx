import { useDispatch } from 'react-redux'
import { addToCart } from '../features/cart/cartSlice'
const products = [
{ id: 1, name: 'Laptop', price: 50000 },
{ id: 2, name: 'Mobile', price: 20000 },
{ id: 3, name: 'Headphones', price: 3000 }
]


const ProductList = () => {
const dispatch = useDispatch()


return (
<div className="products">
<h2>Products</h2>
{products.map(p => (
<div key={p.id} className="product">
<span>{p.name}</span>
<span>₹{p.price}</span>
<button onClick={() => dispatch(addToCart(p))}>Add</button>
</div>
))}
</div>
)
}


export default ProductList