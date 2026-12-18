import styles from './RecentActivity.module.css';

function RecentActivity({ activities }) {
  return (
    <section className={styles.card} aria-label="Recent Activity">
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Recent Activity</h2>
        <span className={styles.cardSubtitle}>Updates &amp; project logs</span>
      </div>

      <ul className={styles.list}>
        {activities.map((activity) => (
          <li key={activity.id} className={styles.item}>
            <span
              className={`${styles.dot} ${
                activity.type === 'project' ? styles.dotProject : styles.dotEmployee
              }`}
              aria-hidden="true"
            />
            <div className={styles.content}>
              <p className={styles.title}>{activity.title}</p>
              <span className={styles.meta}>{activity.meta}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default RecentActivity;
