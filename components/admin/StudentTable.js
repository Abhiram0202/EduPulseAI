import styles from '../../styles/StudentTable.module.css';

const StudentTable = ({ students, filter }) => {
  const isDetailedView = filter === 'High' || filter === 'Low';

  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Risk Level</th>
            {isDetailedView && (
              <>
                <th>Attendance (%)</th>
                <th>Average Mark (%)</th>
                <th>Improvement Needed</th>
              </>
            )}
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td className={student.risk === 'High' ? styles.highRisk : styles.lowRisk}>
                {student.risk}
              </td>
              {isDetailedView && (
                <>
                  <td>{student.attendance}</td>
                  <td>{student.averageMark}</td>
                  <td>{student.improvement}</td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
