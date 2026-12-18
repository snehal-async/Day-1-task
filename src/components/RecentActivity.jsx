function RecentActivity({ activities }) {
  return (
    <section className="card">
      <div className="card-header">
        <h2 className="card-title">Recent Activity</h2>
      </div>

      <ul className="activity-list">
        {activities.map((item) => (
          <li key={item.id} className="activity-item">
            <p className="activity-text">{item.text}</p>
            <span className="activity-time">{item.time}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default RecentActivity;
