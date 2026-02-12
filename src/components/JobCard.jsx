
// Reusable card component for displaying job details

const JobCard = ({ job, searchTerm }) => {

  // Function to highlight searched keyword inside job title
  const highlightMatch = (title) => {
    if (!searchTerm) return title;

    const regex = new RegExp(`(${searchTerm})`, "gi");
    const parts = title.split(regex);

    return parts.map((part, index) =>
      part.toLowerCase() === searchTerm.toLowerCase()
        ? <span key={index} style={{ backgroundColor: "#ffe58f", fontWeight: "bold" }}>{part}</span>
        : part
    );
  };

  return (
    <div style={cardStyle}>
      <h3>{highlightMatch(job.title)}</h3>
      <p>{job.company} • {job.location}</p>
      <span style={badgeStyle}>{job.type}</span>
    </div>
  );
};

const cardStyle = {
  padding: "16px",
  borderRadius: "8px",
  backgroundColor: "#ffffff",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

const badgeStyle = {
  display: "inline-block",
  marginTop: "8px",
  padding: "4px 10px",
  borderRadius: "20px",
  backgroundColor: "#e6f4ff",
  color: "#1677ff",
  fontSize: "12px"
};

export default JobCard;
