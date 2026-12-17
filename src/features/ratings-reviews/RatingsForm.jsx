// Feature: Ratings and Reviews
// Owner: 2416723

import { useState } from "react";
import { useAuth } from "../../hooks/useAuth.js";
import { submitReview } from "./ratingsService.js";
import "./ratings.css";

function RatingsForm({ order, onSuccess }) {
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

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

      setMessage("Thank you! Your review has been submitted.");
      setRating(0);
      setReview("");

      if (onSuccess) onSuccess();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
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
          >
            ★
          </button>
        ))}
      </div>

      <label htmlFor="review">Write your review</label>

      <textarea
        id="review"
        value={review}
        onChange={(e) => setReview(e.target.value)}
        placeholder="Share your experience..."
        maxLength={300}
        rows={4}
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
