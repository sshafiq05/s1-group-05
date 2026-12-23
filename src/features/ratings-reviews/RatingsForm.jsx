import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";

import { useAuth } from "../../hooks/useAuth.js";
import { db } from "../../firebase.js";
import { submitReview } from "./ratingsService.js";

import "./ratings.css";

function RatingsForm({ order, onSuccess }) {
  const { user } = useAuth();

  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");

  // Check whether this order already has a review
  useEffect(() => {
    let active = true;

    async function checkExistingReview() {
      try {
        const reviewRef = doc(db, "reviews", order.id);
        const reviewSnap = await getDoc(reviewRef);

        if (active && reviewSnap.exists()) {
          setSubmitted(true);
        }
      } catch (error) {
        console.error("Failed to check review:", error);

        if (active) {
          setMessage("Unable to check existing review.");
        }
      } finally {
        if (active) {
          setChecking(false);
        }
      }
    }

    checkExistingReview();

    return () => {
      active = false;
    };
  }, [order.id]);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!user) {
      setMessage("Please log in first.");
      return;
    }

    if (order.status !== "picked up") {
      setMessage("You can only review an order after pickup.");
      return;
    }

    if (rating === 0 || !review.trim()) {
      setMessage("Please select a rating and write a review.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      await submitReview({
        orderId: order.id,
        vendorId: order.vendorId,
        userId: user.uid,
        rating,
        review,
      });

      setSubmitted(true);
      setMessage("Thank you! Your review has been submitted.");

      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  if (checking) {
    return <p>Checking review...</p>;
  }

  if (submitted) {
    return (
      <div className="ratings-form">
        <h3>Review Submitted</h3>
        <p>Thank you for sharing your experience!</p>
      </div>
    );
  }

  return (
    <form className="ratings-form" onSubmit={handleSubmit}>
      <h3>Rate Your Order</h3>

      <p>Select your rating:</p>

      <div className="rating-stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={star <= rating ? "star active" : "star"}
            onClick={() => setRating(star)}
            disabled={loading}
          >
            ★
          </button>
        ))}
      </div>

      <label htmlFor={`review-${order.id}`}>Write your review</label>

      <textarea
        id={`review-${order.id}`}
        value={review}
        onChange={(e) => setReview(e.target.value)}
        placeholder="Share your experience..."
        maxLength={300}
        rows={4}
        disabled={loading}
      />

      <p>{review.length}/300 characters</p>

      <button
        type="submit"
        disabled={loading || rating === 0 || !review.trim()}
      >
        {loading ? "Submitting..." : "Submit Review"}
      </button>

      {message && <p>{message}</p>}
    </form>
  );
}

export default RatingsForm;
