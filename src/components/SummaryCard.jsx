import styles from './SummaryCard.module.css';

function SummaryCard({ label, value, detail }) {
  return (
    <div className={styles.card}>
      <span className={styles.label}>{label}</span>
      <div className={styles.value}>{value}</div>
      {detail && <span className={styles.detail}>{detail}</span>}
    </div>
  );
}

export default SummaryCard;
