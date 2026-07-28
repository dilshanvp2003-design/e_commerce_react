import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
} from "../redux/cartSlice";

function Cart() {
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart.cart);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.1;
  const shipping = subtotal > 0 ? 100 : 0;
  const total = subtotal + tax + shipping;

  return (
    <>
      {cart.length === 0 ? (
        <p className="empty">Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-card" key={item.id}>
              <h3>{item.name}</h3>

              <p>Price: ₹{item.price}</p>

              <h4>Quantity: {item.quantity}</h4>

              <div className="btn-group">
                <button
                  className="qty-btn"
                  onClick={() => dispatch(decreaseQty(item.id))}
                >
                  -
                </button>

                <button
                  className="qty-btn"
                  onClick={() => dispatch(increaseQty(item.id))}
                >
                  +
                </button>

                <button
                  className="remove-btn"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="summary">
            <h3>Subtotal : ₹{subtotal.toFixed(2)}</h3>
            <h3>Tax (10%) : ₹{tax.toFixed(2)}</h3>
            <h3>Shipping : ₹{shipping.toFixed(2)}</h3>
            <h2 className="total">
              Total : ₹{total.toFixed(2)}
            </h2>
          </div>
        </>
      )}
    </>
  );
}

export default Cart;