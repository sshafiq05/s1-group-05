import { useState } from "react";
import { useNavigate } from "react-router";
import { useCart } from "../hooks/useCart.js";
import CartItem from "../components/CartItem.jsx";
import CheckoutForm from "../components/CheckoutForm.jsx";

function CartPage() {
  const { cart, total, changeQty, removeFromCart, placeOrder } = useCart();
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handlePlaceOrder(details) {
    setError("");
    setLoading(true);

    try {
      await placeOrder(details);
      navigate("/orders");
    } catch (err) {
      console.error("Failed to place order:", err);
      setError(err.message || "Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (cart.length === 0) {
    return (
      <section>
        <h2 className="section-title">Your cart</h2>
        <p className="muted">
          Your cart is empty. Pick something from a menu first.
        </p>
      </section>
    );
  }

  return (
    <section>
      <h2 className="section-title">Your cart</h2>

      <div className="cart-layout">
        <div className="card">
          <ul className="cart-list">
            {cart.map((line) => (
              <CartItem
                key={line.item.id}
                line={line}
                onChangeQty={changeQty}
                onRemove={removeFromCart}
              />
            ))}
          </ul>

          <p className="cart-total">Total: RM {total.toFixed(2)}</p>
        </div>

        <div>
          {error && <p className="error-message">{error}</p>}

          <CheckoutForm onPlaceOrder={handlePlaceOrder} loading={loading} />
        </div>
      </div>
    </section>
  );
}

export default CartPage;
