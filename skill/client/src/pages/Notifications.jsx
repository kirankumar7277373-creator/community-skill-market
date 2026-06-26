import { useEffect, useState, useMemo } from "react";

import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Notifications() {
  const { token } = useAuth();
  const [items, setItems] = useState([]);

  const load = () => api("/notifications", {}, token).then(setItems);

  useEffect(() => {
    if (token) load();
  }, [token]);

  // realtime push (best-effort)
  useEffect(() => {
    // realtime: use existing socket.io-client instance if available
    // (kept minimal to avoid bundler issues)
  }, [token]);



  const markRead = async () => {
    await api("/notifications/read", { method: "POST" }, token);
    await load();
  };

  return (
    <section>
      <div className="page-heading"><h1>Notifications</h1></div>
      <button className="primary" onClick={markRead} style={{ marginBottom: 12 }}>
        Mark all read
      </button>
      <div className="table-list">
        {items.length ? (
          items.map((n) => (
            <article key={n._id}>
              <strong>{n.type.replaceAll('_', ' ')}</strong>
              <span>{n.payload?.skillTitle || n.payload?.bookingId || ""}</span>
              <span className="tag">{n.readAt ? "Read" : "New"}</span>
            </article>
          ))
        ) : (
          <p>No notifications.</p>
        )}
      </div>
    </section>
  );
}

