import { CalendarDays, MapPin, Star, BookOpen, Hammer, Palette, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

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

export default function SkillCard({ skill }) {
  const CategoryIcon = getCategoryIcon(skill?.category);

  return (
    <article className="skill-card">
      <span className="tag">
        <CategoryIcon size={14} />
        {skill.category}
      </span>
      <h3>{skill.title}</h3>
      <p>{skill.description}</p>
      <div className="meta-row"><MapPin size={16} /> {skill.location || "Community wide"}</div>
      <div className="meta-row"><CalendarDays size={16} /> {skill.availability}</div>
      <div className="skill-footer">
        <strong>{formatINR(skill.hourlyRate)}/hr</strong>

        <span><Star size={16} /> New</span>
        <Link to={`/skills/${skill._id}`}>View</Link>
      </div>
    </article>
  );
}

