import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function AddSkill() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", category: "", description: "", hourlyRate: 0, location: "", availability: "Flexible" });

  const submit = async (event) => {
    event.preventDefault();
    await api("/skills", { method: "POST", body: JSON.stringify(form) }, token);
    navigate("/skills");
  };

  return (
    <section className="form-page">
      <form className="form-card wide" onSubmit={submit}>
        <h1>Add Skill</h1>
        {["title", "category", "location", "availability"].map((field) => <input key={field} placeholder={field} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })} required={field !== "location"} />)}
        <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />

        <div style={{ display: "grid", gap: ".6rem" }}>
          <input
            type="number"
            placeholder="Hourly rate"
            value={form.hourlyRate}
            onChange={(e) => setForm({ ...form, hourlyRate: Number(e.target.value) })}
            required
          />

          <div className="quick-amount">
            {[50, 100, 200, 300, 500].map((amt) => (
              <button
                key={amt}
                type="button"
                className={form.hourlyRate === amt ? "primary" : "button"}
                onClick={() => setForm({ ...form, hourlyRate: amt })}
                style={{ padding: ".55rem .75rem" }}
              >
                ₹{amt}
              </button>
            ))}
          </div>
        </div>

        <button className="primary">Publish Skill</button>
      </form>
    </section>
  );
}
