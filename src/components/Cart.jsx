import { useState } from "react";
import CartItem from "./CartItem.jsx";

function Cart({ cart, onUpdateQuantity, onRemove, total }) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    setOrderPlaced(true);

    // Optional: clear cart after checkout
    // You would call a prop function here if needed (e.g., clearCart())
  };

  if (orderPlaced) {
    return (
      <div className="cart success-message">
        <h2>🎉 Order successfully placed!</h2>
      </div>
    );
  }

  if (cart.length === 0) {
    return <div className="cart empty">YOUR CART IS EMPTY</div>;
  }

  return (
    <>
      <div className="cart">
        <h3>Shopping Cart</h3>
        {cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onRemove={onRemove}
            onUpdateQuantity={onUpdateQuantity}
          />
        ))}
      </div>

      <div className="cart-total">
        <h3>
          Total: $
          {typeof total === "string" ? total : total.toFixed(2)}
        </h3>
        <button className="checkout-btn" onClick={handleCheckout}>
          Checkout
        </button>
      </div>
    </>
  );
}

export default Cart;