import './App.css'
import ProductCard from './components/ProductCard'
import { UseCart } from './Hooks/Usecart'
import {products} from './Data/products.js'
import Cart from './components/Cart'
function App() {
const {addToCart,  cart, removeFromCart, updateQuantity, Total}=UseCart();
  return (
    <>
     <div className="app">
      <header>
        Shopping Cart
      </header>
      <main className='product-card'>
        <section>
        {products.map(product=>(
          <ProductCard
          key={product.id}
          product={product}
          onAddtocart={addToCart}/>
        ))}
        </section>
        <Cart
  cart={cart}
  onRemove={removeFromCart}
  onUpdateQuantity={updateQuantity}
  total={Total}
/>
      </main>
     </div>
    </>
  )
}

export default App
