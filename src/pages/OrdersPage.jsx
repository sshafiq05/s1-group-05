// Feature: Ratings and Reviews
// Owner: 2416723

import { Link } from "react-router";
import { useCart } from "../hooks/useCart.js";
import RatingsForm from "../features/ratings-reviews/RatingsForm.jsx";

function OrdersPage() {
  const { orders = [] } = useCart();

  return (
    <section>
      <h2 className="section-title">My orders</h2>

      {orders.length === 0 ? (
        <p className="muted">
          No orders yet. <Link to="/">Browse vendors</Link>
        </p>
      ) : (
        <ul className="order-list">
          {orders.map((order) => (
            <li key={order.id} className="card">
              <p className="cart-name">
                Pickup {order.pickupTime} · Mahallah {order.mahallah}
              </p>

              <p className="muted">
                {(order.lines || [])
                  .map((line) => `${line.qty}× ${line.item.name}`)
                  .join(", ")}
              </p>

              <p className="price">RM {Number(order.total || 0).toFixed(2)}</p>

              <p>
                Status: <strong>{order.status || "pending"}</strong>
              </p>

              {order.status === "picked up" && <RatingsForm order={order} />}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default OrdersPage;
