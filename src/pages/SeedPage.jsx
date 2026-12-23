import { useState } from "react";
import { Navigate } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { Loading } from "../components/Status.jsx";
import { seedVendors } from "../services/seedVendors.js";

function SeedPage() {
  const { role, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  if (authLoading) {
    return <Loading />;
  }

  if (!role || role !== "admin") {
    return <Navigate to="/" replace />;
  }

  async function handleSeed() {
    try {
      setLoading(true);
      setMessage("");

      const count = await seedVendors();

      setMessage(`Successfully seeded ${count} vendors!`);
    } catch (error) {
      setMessage(`Seeding failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card">
      <h2 className="section-title">Seed Firestore</h2>

      <p>Load vendor and menu data from vendors.json into Firestore.</p>

      <button className="btn" onClick={handleSeed} disabled={loading}>
        {loading ? "Seeding..." : "Load demo data"}
      </button>

      {message && <p>{message}</p>}
    </section>
  );
}

export default SeedPage;
