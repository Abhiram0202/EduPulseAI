import { useRouter } from 'next/router';
import Header from '../components/Header';
import StatCard from '../components/admin/StatCard';
import RiskChart from '../components/admin/RiskChart';
import styles from '../styles/AdminDashboard.module.css';
import { students } from '../data/students';

export default function AdminDashboard() {
  const router = useRouter();

  const handleFilterChange = (newFilter) => {
    router.push(`/student-details?filter=${newFilter}`);
  };

  return (
    <div>
      <Header />
      <main className={styles.main}>
        <h1 className={styles.title}>Admin Dashboard</h1>
        <div className={styles.statsGrid}>
          <StatCard
            title="Total Students"
            value={students.length}
            icon="👥"
            onClick={() => handleFilterChange('All')}
          />
          <StatCard
            title="High-Risk Students"
            value={students.filter((s) => s.risk === 'High').length}
            icon="🔥"
            onClick={() => handleFilterChange('High')}
          />
          <StatCard
            title="Low-Risk Students"
            value={students.filter((s) => s.risk === 'Low').length}
            icon="✅"
            onClick={() => handleFilterChange('Low')}
          />
        </div>
        <div className={styles.chartContainer}>
          <RiskChart />
        </div>
      </main>
    </div>
  );
}
