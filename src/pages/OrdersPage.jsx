import { Link } from "react-router";
import { useCart } from "../hooks/useCart.js";
import RatingsForm from "../features/ratings-reviews/RatingsForm.jsx";

function OrdersPage() {
  const { orders = [] } = useCart();

  function formatDate(timestamp) {
    if (!timestamp) return "Recently ordered";

    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);

    return date.toLocaleString();
  }

  function getStatusClass(status) {
    switch (status) {
      case "pending":
        return "status-pending";
      case "preparing":
        return "status-preparing";
      case "ready":
        return "status-ready";
      case "picked up":
        return "status-completed";
      default:
        return "";
    }
  }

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
              <h3>Order #{order.id.slice(0, 8)}</h3>

              <p className="muted">{formatDate(order.createdAt)}</p>

              <p>
                Customer: <strong>{order.customerName}</strong>
              </p>

              <p>
                Pickup: {order.pickupTime} · Mahallah {order.mahallah}
              </p>

              <p className="muted">
                {(order.lines || [])
                  .map((line) => `${line.qty}× ${line.item.name}`)
                  .join(", ")}
              </p>

              <p className="price">RM {Number(order.total || 0).toFixed(2)}</p>

              <p>
                Status:{" "}
                <strong className={getStatusClass(order.status)}>
                  {order.status || "pending"}
                </strong>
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
