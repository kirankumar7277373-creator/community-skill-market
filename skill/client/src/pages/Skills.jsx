import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { api } from "../api/client.js";
import SkillCard from "../components/SkillCard.jsx";

const sampleSkills = [
  {
    _id: "sample-math",
    category: "Education",
    title: "Math Tutoring",
    description: "One-on-one help for school and college students with flexible evening sessions.",
    location: "Community wide",
    availability: "Evenings",
    hourlyRate: 12
  },
  {
    _id: "sample-bike",
    category: "Home Service",
    title: "Bike Repair",
    description: "Brake tuning, chain fixes, tire replacement, and quick maintenance support.",
    location: "Local pickup",
    availability: "Weekends",
    hourlyRate: 10
  },
  {
    _id: "sample-design",
    category: "Creative",
    title: "Poster Design",
    description: "Clean event posters, social media creatives, and basic brand material.",
    location: "Online",
    availability: "Flexible",
    hourlyRate: 15
  }
];

export default function Skills() { 
  const categories = ["", "Education", "Home Service", "Creative"]; 
  const locations = ["", "Community wide", "Local pickup", "Online"]; 

  const [skills, setSkills] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(12);

  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const totalPages = limit ? Math.max(1, Math.ceil(total / limit)) : 1;


  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category) params.set("category", category);
    if (location) params.set("location", location);
    if (sort) params.set("sort", sort);
    params.set("page", String(page));
    params.set("limit", String(limit));
    return params.toString();
  };

  const loadSkills = async () => {
    setLoading(true);
    setError("");
    try {
      const results = await api(`/skills?${buildQuery()}`);
      // backend may return { items, total }
      if (Array.isArray(results)) {
        setSkills(results);
        setTotal(results.length);
      } else {
        setSkills(results.items || []);
        setTotal(results.total || 0);
      }

      // If backend returns an empty array, do NOT fall back to samples.
      if (Array.isArray(results) && results.length === 0) {
        setSkills([]);
        setTotal(0);
      }
    } catch (e) {
      setError(e?.message || "Failed to load skills");
      // keep a fallback only for demo/dev if backend is unavailable
      setSkills(sampleSkills);
      setTotal(sampleSkills.length);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // whenever filters change, go back to first page
    setPage(1);
  }, [query, category, location, sort, limit]);

  useEffect(() => {
    loadSkills();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, query, category, location, sort, limit]);


  return (
    <section>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Search Skills</span>
          <h1>Browse community services</h1>
        </div>

        <form
          className="searchbar"
          onSubmit={(e) => {
            e.preventDefault();
            setPage(1);
            loadSkills();
          }}
        >
          <input
            placeholder="Search tutoring, repairs, design..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="primary" type="submit">
            <Search size={17} /> Search
          </button>
        </form>
      </div>

      <section style={{ marginBottom: 16 }}>
        <div className="filters-row">
          <label>
            <span style={{ display: "block", fontWeight: 700, marginBottom: 6 }}>Category</span>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c ? c : "All"}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span style={{ display: "block", fontWeight: 700, marginBottom: 6 }}>Location</span>
            <select value={location} onChange={(e) => setLocation(e.target.value)}>
              {locations.map((l) => (
                <option key={l} value={l}>
                  {l ? l : "All"}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span style={{ display: "block", fontWeight: 700, marginBottom: 6 }}>Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="rateAsc">Rate: Low to High</option>
              <option value="rateDesc">Rate: High to Low</option>
            </select>
          </label>

          <label>
            <span style={{ display: "block", fontWeight: 700, marginBottom: 6 }}>Page size</span>
            <select value={limit} onChange={(e) => setLimit(Number(e.target.value))}>
              <option value={6}>6</option>
              <option value={12}>12</option>
              <option value={24}>24</option>
            </select>
          </label>
        </div>

        <div style={{ color: "#5a666c", marginTop: 10 }}>
          {loading ? "Loading..." : total ? `${total} result(s)` : "No results"}
        </div>
      </section>

      {error ? <p className="error">{error}</p> : null}

      {loading ? (
        <p>Loading skills...</p>
      ) : skills.length ? (
        <div className="skill-grid">
          {skills.map((skill) => (
            <SkillCard key={skill._id} skill={skill} />
          ))}
        </div>
      ) : (
        <p>No skills found. Try a different search.</p>
      )}

      {totalPages > 1 ? (
        <div className="pagination">
          <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
            Prev
          </button>
          <span>
            Page {page} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => p + 1)}
            disabled={page >= totalPages}
          >
            Next
          </button>
        </div>
      ) : null}
      

    </section>
  );
}
