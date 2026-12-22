// Feature: Ratings and Reviews
// Owner: 2416723

import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../../firebase.js";

const reviewsCollection = collection(db, "reviews");

// Submit one review per order
export async function submitReview({
  orderId,
  vendorId,
  rating,
  review,
  userId,
}) {
  if (!orderId || !vendorId || !userId) {
    throw new Error("Missing order information.");
  }

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error("Rating must be between 1 and 5.");
  }

  if (!review.trim()) {
    throw new Error("Review cannot be empty.");
  }

  if (review.trim().length > 300) {
    throw new Error("Review cannot exceed 300 characters.");
  }

  // Check that the order exists and belongs to the customer
  const orderRef = doc(db, "orders", orderId);
  const orderSnap = await getDoc(orderRef);

  if (!orderSnap.exists()) {
    throw new Error("Order not found.");
  }

  const order = orderSnap.data();

  if (order.userId !== userId) {
    throw new Error("You cannot review another customer's order.");
  }

  if (order.vendorId !== vendorId) {
    throw new Error("Invalid vendor information.");
  }

  if (order.status !== "picked up") {
    throw new Error("You can only review picked up orders.");
  }

  // Use orderId as review document ID
  const reviewRef = doc(db, "reviews", orderId);

  const existingReview = await getDoc(reviewRef);

  if (existingReview.exists()) {
    throw new Error("This order has already been reviewed.");
  }

  await setDoc(reviewRef, {
    orderId,
    vendorId,
    userId,
    rating,
    review: review.trim(),
    createdAt: serverTimestamp(),
  });

  return reviewRef;
}

// Get reviews belonging to one vendor
export async function getVendorReviews(vendorId) {
  const reviewsQuery = query(
    reviewsCollection,
    where("vendorId", "==", vendorId),
  );

  const snapshot = await getDocs(reviewsQuery);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
}
