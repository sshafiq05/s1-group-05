import { useEffect, useState } from "react";
import { CartContext } from "./cart-context.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { useAuth } from "../hooks/useAuth.js";

import {
  createOrder,
  listenToCustomerOrders,
} from "../services/ordersService.js";

export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage("campuseats-cart", []);
  const [orders, setOrders] = useState([]);

  const { user } = useAuth();

  // Listen to orders belonging to the logged-in customer
  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }

    const unsubscribe = listenToCustomerOrders(
      user.uid,
      (customerOrders) => {
        setOrders(customerOrders);
      },
      (error) => {
        console.error("Failed to load customer orders:", error);
      },
    );

    return unsubscribe;
  }, [user]);

  function addToCart(item) {
    setCart((prev) => {
      const existing = prev.find((line) => line.item.id === item.id);

      if (existing) {
        return prev.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line,
        );
      }

      return [...prev, { item, qty: 1 }];
    });
  }

  function changeQty(itemId, delta) {
    setCart((prev) =>
      prev
        .map((line) =>
          line.item.id === itemId ? { ...line, qty: line.qty + delta } : line,
        )
        .filter((line) => line.qty > 0),
    );
  }

  function removeFromCart(itemId) {
    setCart((prev) => prev.filter((line) => line.item.id !== itemId));
  }

  // Create order through ordersService
  async function placeOrder(details) {
    if (!user) {
      throw new Error("Please log in before placing an order.");
    }

    const newOrder = await createOrder({
      userId: user.uid,
      details,
      cart,
    });

    setCart([]);

    return newOrder;
  }

  const count = cart.reduce((sum, line) => sum + line.qty, 0);

  const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0);

  const value = {
    cart,
    orders,
    count,
    total,
    addToCart,
    changeQty,
    removeFromCart,
    placeOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
