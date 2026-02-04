import ProductList from './components/ProductList'
import Cart from './components/Cart'


const App = () => {
return (
<div className="container">
<h1>🛍️ E‑Commerce Cart</h1>
<div className="layout">
<ProductList />
<Cart />
</div>
</div>
)
}


export default App