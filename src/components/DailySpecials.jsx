import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import "./DailySpecials.css";

function DailySpecials({ vendors }) {
  const navigate = useNavigate();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Find all available daily specials
  const specials = vendors.flatMap((vendor) =>
    (vendor.menu || [])
      .filter((item) => item.dailySpecial === true && item.available)
      .map((item) => ({
        ...item,
        vendorId: vendor.id,
        vendorName: vendor.name,
      })),
  );

  if (specials.length === 0) return null;

  // Demo countdown: 24 hours from first render
  const countdownDuration = 24 * 60 * 60 * 1000;

  return (
    <section className="daily-special-section">
      <div className="daily-special-heading">
        <div>
          <span className="daily-special-label">TODAY'S PICK</span>
          <h2 className="section-title">Daily Special</h2>
          <p className="muted">
            Today's favourites, available for a limited time.
          </p>
        </div>
      </div>

      <div className="daily-special-grid">
        {specials.map((item) => {
          const endTime =
            Math.ceil(now / countdownDuration) * countdownDuration;
          const remaining = Math.max(0, endTime - now);

          const hours = Math.floor(remaining / 3600000);
          const minutes = Math.floor((remaining % 3600000) / 60000);
          const seconds = Math.floor((remaining % 60000) / 1000);

          return (
            <button
              type="button"
              className="daily-special-card"
              key={`${item.vendorId}-${item.id}`}
              onClick={() => navigate(`/vendor/${item.vendorId}`)}
            >
              <div className="daily-special-banner">
                <span>⭐ DAILY SPECIAL</span>
                <span className="daily-special-price">
                  RM {Number(item.price).toFixed(2)}
                </span>
              </div>

              <div className="daily-special-content">
                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <div className="daily-special-vendor">{item.vendorName}</div>

                <div className="daily-special-countdown">
                  <span>⏳ Ends in</span>
                  <strong>
                    {String(hours).padStart(2, "0")}:
                    {String(minutes).padStart(2, "0")}:
                    {String(seconds).padStart(2, "0")}
                  </strong>
                </div>

                <span className="daily-special-link">View menu →</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default DailySpecials;
