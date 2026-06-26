import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Bookings() {
  const { token, user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const load = () => api("/bookings", {}, token).then(setBookings);
  useEffect(() => { load(); }, [token]);


  const updateStatus = async (id, status) => {
    await api(`/bookings/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }, token);
    await load();
  };

  return (
    <section>
      <div className="page-heading"><h1>Bookings</h1></div>
      <div className="table-list">
        {bookings.map((booking) => {
          const isProvider = booking.provider?._id ? booking.provider._id === user._id : false;
          return (
            <article key={booking._id}>
              <strong>{booking.skill?.title}</strong>
              <span>{new Date(booking.scheduledAt).toLocaleString()}</span>
              <span className="tag">{booking.status}</span>
              {isProvider && booking.status === "pending" ? (
                <div className="booking-actions">
                  <button className="primary" onClick={() => updateStatus(booking._id, "accepted")}>Accept</button>
                  <button onClick={() => updateStatus(booking._id, "rejected")}>Reject</button>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}

