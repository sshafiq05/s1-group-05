// Feature: Ratings and Reviews
// Owner: 2416723

import { useEffect, useState } from "react";
import { getVendorReviews } from "./ratingsService.js";
import ReviewsList from "./ReviewsList.jsx";

function ReviewsSection({ vendorId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadReviews() {
      try {
        setLoading(true);
        const data = await getVendorReviews(vendorId);
        setReviews(data);
        setError("");
      } catch (err) {
        setError("Unable to load reviews.");
      } finally {
        setLoading(false);
      }
    }

    loadReviews();
  }, [vendorId]);

  if (loading) return <p>Loading reviews...</p>;
  if (error) return <p>{error}</p>;

  return <ReviewsList reviews={reviews} />;
}

export default ReviewsSection;
