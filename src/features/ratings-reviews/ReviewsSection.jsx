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
    let active = true;

    async function loadReviews() {
      try {
        setLoading(true);
        setError("");

        const data = await getVendorReviews(vendorId);

        if (active) {
          setReviews(data);
        }
      } catch (err) {
        console.error("Failed to load reviews:", err);

        if (active) {
          setError("Unable to load reviews.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    if (vendorId) {
      loadReviews();
    } else {
      setReviews([]);
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [vendorId]);

  if (loading) return <p>Loading reviews...</p>;
  if (error) return <p>{error}</p>;

  return <ReviewsList reviews={reviews} />;
}

export default ReviewsSection;
