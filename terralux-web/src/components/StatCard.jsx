import "../styles/StatCard.css";
function StatCard({ title, value, unit, icon, trend, description }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-card-icon">{icon}</span>
        <span className="stat-card-trend">{trend}</span>
      </div>

      <h3>{title}</h3>

      <div className="stat-card-value">
        {value}
        <span>{unit}</span>
      </div>

      <p>{description}</p>
    </div>
  );
}

export default StatCard;
