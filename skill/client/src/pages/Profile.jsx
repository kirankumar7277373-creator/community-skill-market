import { useState } from "react";
import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Profile() {
  const { user, token, setUser } = useAuth();
  const [form, setForm] = useState({ name: user.name, phone: user.phone || "", location: user.location || "", bio: user.bio || "" });

  const save = async (event) => {
    event.preventDefault();
    const updated = await api("/users/profile", { method: "PUT", body: JSON.stringify(form) }, token);
    setUser({ ...user, ...updated, token });
  };

  return (
    <section className="form-page">
      <form className="form-card wide" onSubmit={save}>
        <h1>User Profile</h1>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <textarea placeholder="Bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
        <button className="primary">Save Profile</button>
      </form>
    </section>
  );
}
