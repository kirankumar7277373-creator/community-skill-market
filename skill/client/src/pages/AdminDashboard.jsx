import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminDashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState(null);
  useEffect(() => { api("/admin/stats", {}, token).then(setStats); }, [token]);
  if (!stats) return <p>Loading dashboard...</p>;

  return (
    <section>
      <div className="page-heading"><h1>Admin Dashboard</h1></div>
      <div className="admin-grid">
        <article><strong>{stats.users}</strong><span>Users</span></article>
        <article><strong>{stats.skills}</strong><span>Skills</span></article>
        <article><strong>{stats.bookings}</strong><span>Bookings</span></article>
        <article><strong>{stats.reviews}</strong><span>Reviews</span></article>
      </div>
      <h2>Latest Bookings</h2>
      <div className="table-list">
        {stats.latestBookings.map((booking) => <article key={booking._id}><strong>{booking.skill?.title}</strong><span>{booking.customer?.name} to {booking.provider?.name}</span><span className="tag">{booking.status}</span></article>)}
      </div>
    </section>
  );
}
