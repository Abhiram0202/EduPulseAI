import styles from '../../styles/StatCard.module.css';

const StatCard = ({ title, value, icon, onClick }) => {
  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.icon}>{icon}</div>
      <div className={styles.info}>
        <p className={styles.title}>{title}</p>
        <p className={styles.value}>{value}</p>
      </div>
    </div>
  );
};

export default StatCard;
