function SummaryCard({ label, value, note }) {
  return (
    <div className="summary-card">
      <span className="summary-label">{label}</span>
      <div className="summary-value">{value}</div>
      {note && <span className="summary-note">{note}</span>}
    </div>
  );
}

export default SummaryCard;
