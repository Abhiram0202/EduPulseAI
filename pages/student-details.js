import { useRouter } from 'next/router';
import Header from '../components/Header';
import StudentTable from '../components/admin/StudentTable';
import { students } from '../data/students';
import styles from '../styles/AdminDashboard.module.css';

export default function StudentDetails() {
  const router = useRouter();
  const { filter } = router.query;

  const filteredStudents = students.filter((student) => {
    if (filter === 'All' || !filter) {
      return true;
    }
    return student.risk === filter;
  });

  return (
    <div>
      <Header />
      <main className={styles.main}>
        <h1 className={styles.title}>{filter} Risk Students</h1>
        <StudentTable students={filteredStudents} filter={filter} />
      </main>
    </div>
  );
}
