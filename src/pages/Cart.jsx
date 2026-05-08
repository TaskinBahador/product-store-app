import { useDispatch, useSelector } from "react-redux";

import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} from "../features/cart/cartSlice";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <h2 style={{ padding: "30px" }}>
        Cart is Empty
      </h2>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>

      {cartItems.map((item) => (
        <div className="cart-item" key={item.id}>
          <img
            src={item.image}
            alt={item.title}
          />

          <div className="cart-info">
            <h3>{item.title}</h3>

            <p>${item.price}</p>

            <div className="qty-buttons">
              <button
                onClick={() =>
                  dispatch(decreaseQty(item.id))
                }
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() =>
                  dispatch(increaseQty(item.id))
                }
              >
                +
              </button>
            </div>

            <button
              className="remove-btn"
              onClick={() =>
                dispatch(removeFromCart(item.id))
              }
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <h2>Total: ${totalPrice.toFixed(2)}</h2>

      <button
        className="clear-btn"
        onClick={() => dispatch(clearCart())}
      >
        Clear Cart
      </button>
    </div>
  );
}

export default Cart;