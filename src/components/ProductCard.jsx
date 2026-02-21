import {FaShoppingCart} from "react-icons/fa"
function ProductCard({product,onAddtocart}) {
  return (
    <div className="product-cart">
        <h3>{product.name}</h3>
        <p className="price">${product.price}</p>
        <button onClick={()=>(onAddtocart(product))}>
            <FaShoppingCart/>Add To Cart
        </button>
    </div>
  )
}

export default ProductCard