import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", location: "" });
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    // quick client-side validation to prevent backend crash/500 noise
    if (mode !== "login" && form.password && form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      mode === "login" ? await login(form.email, form.password) : await register(form);
      navigate("/skills");
    } catch (err) {
      setError(err.message || "Authentication failed");
    }
  };

  return (
    <section className="form-page">
      <form className="form-card" onSubmit={submit}>
        <h1>{mode === "login" ? "Login" : "Create Account"}</h1>
        {mode === "register" && <input placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />}
        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        {mode === "register" && <input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />}
        {error && <p className="error">{error}</p>}
        <button className="primary" type="submit">{mode === "login" ? "Login" : "Register"}</button>
        <button type="button" onClick={() => setMode(mode === "login" ? "register" : "login")}>{mode === "login" ? "Need an account? Register" : "Already have an account? Login"}</button>
      </form>
    </section>
  );
}
