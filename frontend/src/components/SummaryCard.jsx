
function SummaryCard({ title, count, icon }) {
  return (
    <div className="card">
      {icon}
      <h3>{title}</h3>
      <p>{count}</p>
    </div>
  );
}

export default SummaryCard;
