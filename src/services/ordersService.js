import {
  collection,
  addDoc,
  doc,
  query,
  where,
  onSnapshot,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase.js";

const ordersCollection = collection(db, "orders");

// Customer creates a new order
export async function createOrder({ userId, details, cart }) {
  if (!userId) {
    throw new Error("Customer must be logged in.");
  }

  if (!cart || cart.length === 0) {
    throw new Error("Your cart is empty.");
  }

  if (
    !details?.name?.trim() ||
    details.name.trim().length < 3 ||
    !details.mahallah ||
    !details.pickupTime
  ) {
    throw new Error("Please provide valid checkout information.");
  }

  // Validate cart items
  for (const line of cart) {
    if (
      !line.item?.id ||
      !line.item?.vendorId ||
      !line.item?.name ||
      !Number.isInteger(line.qty) ||
      line.qty <= 0 ||
      !Number.isFinite(Number(line.item.price)) ||
      Number(line.item.price) < 0
    ) {
      throw new Error("Invalid cart item information.");
    }
  }

  // Ensure all items belong to one vendor
  const vendorIds = [...new Set(cart.map((line) => line.item.vendorId))];

  if (vendorIds.length !== 1) {
    throw new Error("Please order from one vendor at a time.");
  }

  const total = cart.reduce(
    (sum, line) => sum + Number(line.item.price) * line.qty,
    0,
  );

  if (!Number.isFinite(total) || total <= 0) {
    throw new Error("Invalid order total.");
  }

  const orderData = {
    userId,
    customerName: details.name.trim(),
    mahallah: details.mahallah,
    pickupTime: details.pickupTime,
    vendorId: vendorIds[0],
    status: "pending",
    lines: cart,
    total,
    createdAt: serverTimestamp(),
  };

  const document = await addDoc(ordersCollection, orderData);

  return {
    id: document.id,
    ...orderData,
  };
}

// Listen to orders belonging to one customer
export function listenToCustomerOrders(userId, callback, onError) {
  const ordersQuery = query(ordersCollection, where("userId", "==", userId));

  return onSnapshot(
    ordersQuery,
    (snapshot) => {
      const orders = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));

      callback(orders);
    },
    onError,
  );
}

// Listen to orders belonging to one vendor
export function listenToVendorOrders(vendorId, callback, onError) {
  const ordersQuery = query(
    ordersCollection,
    where("vendorId", "==", vendorId),
  );

  return onSnapshot(
    ordersQuery,
    (snapshot) => {
      const orders = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));

      callback(orders);
    },
    onError,
  );
}

// Vendor updates order status
export async function updateOrderStatus(orderId, newStatus) {
  const allowedStatuses = ["preparing", "ready", "picked up"];

  if (!allowedStatuses.includes(newStatus)) {
    throw new Error("Invalid order status.");
  }

  const orderRef = doc(db, "orders", orderId);

  return updateDoc(orderRef, {
    status: newStatus,
    updatedAt: serverTimestamp(),
  });
}
