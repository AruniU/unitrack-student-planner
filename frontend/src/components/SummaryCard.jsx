function SummaryCard({ title, count, icon }) {
  return (
    <div className="card">
      <div className="summary-card-header">
        <div className="summary-card-icon">
          {icon}
        </div>
        <span>{title}</span>
      </div>

      <h2 className="summary-card-count">{count}</h2>
      <p className="summary-card-label">Assignments</p>
    </div>
  );
}

export default SummaryCard;
