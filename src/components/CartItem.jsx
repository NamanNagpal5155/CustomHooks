import { FaTrash, FaMinus,FaPlus } from "react-icons/fa"
function CartItem({item, onUpdateQuantity, onRemove}) {
  return (
    <div className="cart-item">
      <div className="item-details">
        <h4>{item.name}</h4>
        <h4>{item.price}</h4>
        <div className="quantity-controls">
          <button
          onClick={()=> onUpdateQuantity(
            item.id ,item.quantity-1
          )}>
            <FaMinus/>
            <span>{item.quantity}</span>
          </button>
                <button
          onClick={()=> onUpdateQuantity(
            item.id ,item.quantity+1
          )}>
            <FaPlus/>
          </button>
        </div>
      </div>
      <button
      className="remove-btn"
      onClick={()=>onRemove(item.id)}>
        <FaTrash/>
      </button>
    </div>
  )
}

export default CartItem