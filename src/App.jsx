import { useState } from "react";

function App() {
  // Mock data
  const jobs = [
    { id: 1, title: "Frontend Intern", company: "Acme Corp", location: "Remote", type: "Internship" },
    { id: 2, title: "Backend Developer", company: "Techify", location: "On-site", type: "Full-time" },
    { id: 3, title: "Full Stack Intern", company: "CodeWorks", location: "Remote", type: "Internship" },
    { id: 4, title: "UI Developer", company: "PixelSoft", location: "On-site", type: "Full-time" }
  ];

  // State for filters
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [jobType, setJobType] = useState("All");

  // Filtering jobs based on search and dropdown values
  const filteredJobs = jobs.filter((job) => {
    const matchesTitle = job.title.toLowerCase().includes(search.toLowerCase());
    const matchesLocation = location === "All" || job.location === location;
    const matchesType = jobType === "All" || job.type === jobType;

    return matchesTitle && matchesLocation && matchesType;
  });

  // Highlight search word in title
  const highlightText = (text) => {
    if (!search) return text;

    const parts = text.split(new RegExp(`(${search})`, "gi"));

    return parts.map((part, index) =>
      part.toLowerCase() === search.toLowerCase() ? (
        <span key={index} style={{ backgroundColor: "#ffe58f" }}>
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Job Listings</h1>

        {/* Filters */}
        <div style={styles.filters}>
          <input
            type="text"
            placeholder="Search by title"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.input}
          />

          <select value={location} onChange={(e) => setLocation(e.target.value)} style={styles.input}>
            <option value="All">All Locations</option>
            <option value="Remote">Remote</option>
            <option value="On-site">On-site</option>
          </select>

          <select value={jobType} onChange={(e) => setJobType(e.target.value)} style={styles.input}>
            <option value="All">All Types</option>
            <option value="Internship">Internship</option>
            <option value="Full-time">Full-time</option>
          </select>
        </div>

        <p style={{ marginBottom: "15px" }}>
          {filteredJobs.length} job(s) found
        </p>

        {/* Job Cards */}
        <div style={styles.grid}>
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div key={job.id} style={styles.card}>
                <h3>{highlightText(job.title)}</h3>
                <p style={{ color: "#555", fontSize: "14px" }}>
                  {job.company} • {job.location}
                </p>
                <span style={styles.badge}>{job.type}</span>
              </div>
            ))
          ) : (
            <p>No jobs match your search.</p>
          )}
        </div>
      </div>
    </div>
  );
}

// Simple styling
const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f4f6f8",
    padding: "30px",
    fontFamily: "Arial, sans-serif"
  },
  container: {
    maxWidth: "900px",
    margin: "0 auto"
  },
  heading: {
    textAlign: "center",
    marginBottom: "25px"
  },
  filters: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "20px"
  },
  input: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "15px"
  },
  card: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
  },
  badge: {
    display: "inline-block",
    marginTop: "8px",
    padding: "4px 10px",
    borderRadius: "20px",
    backgroundColor: "#98afd6",
    fontSize: "12px"
  }
};

export default App;

