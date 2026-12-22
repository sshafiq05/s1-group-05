import { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";

import { db } from "../firebase.js";
import { useAuth } from "../hooks/useAuth.js";

import {
  listenToVendorOrders,
  updateOrderStatus,
} from "../services/ordersService.js";

function VendorOrdersPage() {
  const { user, role } = useAuth();

  const [vendorId, setVendorId] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    if (!user || role !== "vendor") {
      setLoading(false);
      return;
    }

    let active = true;

    async function loadVendor() {
      try {
        const vendorsQuery = query(
          collection(db, "vendors"),
          where("ownerUid", "==", user.uid),
        );

        const snapshot = await getDocs(vendorsQuery);

        if (!active) return;

        if (snapshot.empty) {
          setError("No vendor is assigned to this account.");
          setLoading(false);
          return;
        }

        setVendorId(snapshot.docs[0].id);
        setError("");
      } catch (err) {
        console.error(err);

        if (active) {
          setError("Failed to load vendor information.");
          setLoading(false);
        }
      }
    }

    loadVendor();

    return () => {
      active = false;
    };
  }, [user, role]);

  useEffect(() => {
    if (!vendorId) return;

    setLoading(true);

    const unsubscribe = listenToVendorOrders(
      vendorId,
      (vendorOrders) => {
        const sortedOrders = [...vendorOrders].sort((a, b) => {
          const timeA = a.createdAt?.toMillis?.() || 0;
          const timeB = b.createdAt?.toMillis?.() || 0;
          return timeB - timeA;
        });

        setOrders(sortedOrders);
        setError("");
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError("Failed to load orders.");
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [vendorId]);

  async function handleStatusUpdate(orderId, newStatus) {
    setUpdatingId(orderId);
    setError("");

    try {
      await updateOrderStatus(orderId, newStatus);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to update order status.");
    } finally {
      setUpdatingId(null);
    }
  }

  function getNextStatus(status) {
    if (status === "pending") return "preparing";
    if (status === "preparing") return "ready";
    if (status === "ready") return "picked up";
    return null;
  }

  if (role !== "vendor") {
    return (
      <section>
        <h2 className="section-title">Vendor Orders</h2>
        <p className="muted">Only vendor accounts can access this page.</p>
      </section>
    );
  }

  if (loading) {
    return <p>Loading vendor orders...</p>;
  }

  return (
    <section>
      <h2 className="section-title">Vendor Orders</h2>

      <p className="muted">Manage orders received by your restaurant.</p>

      {error && <p className="field-error">{error}</p>}

      {orders.length === 0 && !error ? (
        <p className="muted">No orders received yet.</p>
      ) : (
        <div className="order-list">
          {orders.map((order) => {
            const nextStatus = getNextStatus(order.status);

            return (
              <article className="card" key={order.id}>
                <h3>Order #{order.id.slice(0, 8)}</h3>

                <p>
                  Customer: <strong>{order.customerName}</strong>
                </p>

                <p>Mahallah: {order.mahallah}</p>
                <p>Pickup time: {order.pickupTime}</p>

                <h4>Items</h4>

                <ul>
                  {order.lines?.map((line, index) => (
                    <li key={line.item.id || index}>
                      {line.qty} × {line.item.name}
                    </li>
                  ))}
                </ul>

                <p>Total: RM {Number(order.total).toFixed(2)}</p>

                <p>
                  Status: <strong>{order.status}</strong>
                </p>

                {nextStatus && (
                  <button
                    className="btn"
                    disabled={updatingId === order.id}
                    onClick={() => handleStatusUpdate(order.id, nextStatus)}
                  >
                    {updatingId === order.id
                      ? "Updating..."
                      : `Mark as ${nextStatus}`}
                  </button>
                )}

                {order.status === "picked up" && (
                  <p className="muted">This order has been completed.</p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default VendorOrdersPage;
