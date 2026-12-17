// Feature: Ratings and Reviews
// Owner: 2416723

import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../../firebase.js";

const reviewsCollection = collection(db, "reviews");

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

  const existingReviewQuery = query(
    reviewsCollection,
    where("orderId", "==", orderId),
  );

  const existingReviews = await getDocs(existingReviewQuery);

  if (!existingReviews.empty) {
    throw new Error("This order has already been reviewed.");
  }

  return addDoc(reviewsCollection, {
    orderId,
    vendorId,
    userId,
    rating,
    review: review.trim(),
    createdAt: serverTimestamp(),
  });
}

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
