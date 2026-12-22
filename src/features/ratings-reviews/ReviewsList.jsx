// Feature: Ratings and Reviews
// Owner: 2416723

function ReviewsList({ reviews = [] }) {
  if (reviews.length === 0) {
    return (
      <div className="reviews-list">
        <h3>Customer Reviews</h3>
        <p>No reviews yet. Be the first to review!</p>
      </div>
    );
  }

  function formatDate(timestamp) {
    if (!timestamp) return "";

    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);

    return date.toLocaleDateString();
  }

  return (
    <div className="reviews-list">
      <h3>Customer Reviews ({reviews.length})</h3>

      {reviews.map((item) => (
        <div className="review-card" key={item.id}>
          <div className="review-header">
            <strong>
              {item.studentName || item.customerName || "Student"}
            </strong>

            <span>{item.rating} / 5 ★</span>
          </div>

          <p>{item.review}</p>

          {item.createdAt && <small>{formatDate(item.createdAt)}</small>}
        </div>
      ))}
    </div>
  );
}

export default ReviewsList;
