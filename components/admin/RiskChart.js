
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Label } from 'recharts';
import styles from '../../styles/RiskChart.module.css';
import { students } from '../../data/students';

const RiskChart = () => {
  const highRiskCount = students.filter((s) => s.risk === 'High').length;
  const lowRiskCount = students.filter((s) => s.risk === 'Low').length;

  const data = [
    { name: 'Low Risk', value: lowRiskCount },
    { name: 'High Risk', value: highRiskCount },
  ];

  return (
    <div className={styles.chartContainer}>
      <h3 className={styles.chartTitle}>Line Graph</h3>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data} margin={{ top: 20, right: 40, left: 20, bottom: 40 }}>
          <CartesianGrid stroke="#b0b0b0" />
          <XAxis dataKey="name">
            <Label value="Risk Level" offset={-25} position="insideBottom" />
          </XAxis>
          <YAxis allowDecimals={false}>
            <Label value="Number of Students" angle={-90} offset={-10} position="insideLeft" style={{ textAnchor: 'middle' }} />
          </YAxis>
          <Tooltip />
          <Line type="linear" dataKey="value" stroke="#ff7300" strokeWidth={2} dot={{ r: 5, fill: '#ff7300' }} activeDot={{ r: 7 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RiskChart;
