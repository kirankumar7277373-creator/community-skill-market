import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CalendarCheck, MessageCircle, Search, Star, BookOpen, Hammer, Palette, Sparkles } from "lucide-react";

const previewSkills = [

  {
    category: "Education",
    title: "Math Tutoring",
    description: "One-on-one help for school and college students with flexible evening sessions.",
    location: "Community wide",
    rate: "₹12/hr"
  },
  {
    category: "Home Service",
    title: "Bike Repair",
    description: "Brake tuning, chain fixes, tire replacement, and quick maintenance support.",
    location: "Local pickup",
    rate: "$10/hr"
  },
  {
    category: "Creative",
    title: "Poster Design",
    description: "Clean event posters, social media creatives, and basic brand material.",
    location: "Online",
    rate: "$15/hr"
  }
];

export default function Home() {
  const navigate = useNavigate();
  const [homeQuery, setHomeQuery] = useState("repair, tutoring, design");

  const previewSuggestions = useMemo(() => [
    "repair",
    "tutoring",
    "design"
  ], []);

  const goToSkills = (q) => {
    const query = (q ?? "").trim();
    navigate(`/skills${query ? `?q=${encodeURIComponent(query)}` : ""}`);
  };

  return (
    <>
      <section className="home-grid">

        <div className="hero-copy">
          <span className="eyebrow">Community Skill Marketplace</span>
          <h1>Find trusted local skills and offer your own talent.</h1>
          <p>Search nearby services, book providers, review completed work, and chat in real time.</p>
          <div className="hero-actions">
            <Link to="/skills" className="button primary"><Search size={18} /> Search Skills</Link>
            <Link to="/add-skill" className="button"><Star size={18} /> Offer a Skill</Link>
          </div>
        </div>
        <div className="hero-panel">
          <div className="stat"><Search /> <span><strong>Search services</strong><br />by skill or location</span></div>
          <div className="stat"><CalendarCheck /> <span><strong>Book providers</strong><br />for your preferred time</span></div>
          <div className="stat"><MessageCircle /> <span><strong>Real-time chat</strong><br />before work begins</span></div>
        </div>
      </section>

      <section className="preview-section">
        <div className="page-heading">
          <div>
            <span className="eyebrow">Search Skills</span>
            <h2>Browse community services</h2>
          </div>
          <form
            className="searchbar preview-search"
            onSubmit={(e) => {
              e.preventDefault();
              goToSkills(homeQuery);
            }}
          >
            <input
              value={homeQuery}
              onChange={(e) => setHomeQuery(e.target.value)}
              placeholder="Search tutoring, repairs, design..."
            />
            <button className="button primary" type="submit">
              <Search size={17} /> Search
            </button>
          </form>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
            {previewSuggestions.map((s) => (
              <button
                key={s}
                type="button"
                className="primary-link"
                onClick={() => goToSkills(s)}
                style={{ padding: ".45rem .7rem", borderRadius: 999, border: "1px solid #cfd8d3", background: "#fff" }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="skill-grid">
          {previewSkills.map((skill) => (
              <article className="skill-card" key={skill.title}>
              <span className="tag">
                {(() => {
                  const c = (skill?.category || "").toLowerCase();
                  const Icon =
                    c.includes("education") || c.includes("tutor")
                      ? BookOpen
                      : c.includes("home") || c.includes("service") || c.includes("repair") || c.includes("bike")
                        ? Hammer
                        : c.includes("creative") || c.includes("design") || c.includes("poster")
                          ? Palette
                          : Sparkles;
                  return <Icon size={14} />;
                })()}
                {skill.category}
              </span>
              <h3>{skill.title}</h3>

              <p>{skill.description}</p>
              <div className="meta-row">Location: {skill.location}</div>
              <div className="skill-footer">
                <strong>{skill.rate}</strong>
                <Link to="/skills">View</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
