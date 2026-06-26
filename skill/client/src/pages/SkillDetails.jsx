import { useEffect, useState } from "react";
import { BookOpen, Hammer, Palette, Sparkles } from "lucide-react";
import { useParams } from "react-router-dom";
import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

const formatINR = (value) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return "₹0";
  try {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
  } catch {
    return `₹${n}`;
  }
};

const getCategoryIcon = (category) => {

  const c = (category || "").toLowerCase();
  if (c.includes("education") || c.includes("tutor")) return BookOpen;
  if (c.includes("home") || c.includes("service") || c.includes("repair") || c.includes("bike")) return Hammer;
  if (c.includes("creative") || c.includes("design") || c.includes("poster")) return Palette;
  return Sparkles;
};

export default function SkillDetails() {

  const { id } = useParams();
  const { token } = useAuth();
  const [data, setData] = useState(null);
  const [scheduledAt, setScheduledAt] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const load = async () => setData(await api(`/skills/${id}`));

  useEffect(() => { load(); }, [id]);
  if (!data) return <p>Loading skill...</p>;
  const { skill, reviews } = data;

  const book = async () => {
    await api("/bookings", { method: "POST", body: JSON.stringify({ skillId: skill._id, scheduledAt }) }, token);
    alert("Booking request sent");
  };

  const review = async () => {
    await api("/reviews", { method: "POST", body: JSON.stringify({ skillId: skill._id, rating, comment }) }, token);
    setComment("");
    await load();
  };

  return (
    <section className="details-layout">
      <article className="details-main">
        <span className="tag">
          {(() => {
            const CategoryIcon = getCategoryIcon(skill?.category);
            return <CategoryIcon size={14} />;
          })()}
          {skill.category}
        </span>
        <h1>{skill.title}</h1>


        <p>{skill.description}</p>
        <p><strong>Provider:</strong> {skill.provider.name}</p>
        <p><strong>Location:</strong> {skill.location || "Community wide"}</p>
        <p><strong>Rate:</strong> {formatINR(skill.hourlyRate)}/hr</p>

      </article>
      <aside className="side-panel">
        <h2>Book Service</h2>
        <input type="datetime-local" value={scheduledAt} onChange={(e) => setScheduledAt(e.target.value)} />
        <button className="primary" onClick={book} disabled={!token || !scheduledAt}>Book</button>
        <h2>Reviews</h2>
        <input type="number" min="1" max="5" value={rating} onChange={(e) => setRating(Number(e.target.value))} />
        <textarea placeholder="Write a review" value={comment} onChange={(e) => setComment(e.target.value)} />
        <button onClick={review} disabled={!token || !comment}>Post Review</button>
        {reviews.map((item) => <p key={item._id} className="review"><strong>{item.rating}/5</strong> {item.comment}</p>)}
      </aside>
    </section>
  );
}
