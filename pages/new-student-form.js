
import { useState } from "react";
import { useRouter } from "next/router";
import Header from "../components/Header";
import styles from "../styles/NewStudentForm.module.css";
import { students } from "../data/students.js";

export default function NewStudentForm() {
  const [name, setName] = useState("");
  const [collegeId, setCollegeId] = useState("");
  const [email, setEmail] = useState("");
  const [math, setMath] = useState("");
  const [science, setScience] = useState("");
  const [english, setEnglish] = useState("");
  const [history, setHistory] = useState("");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();

    const average = (parseInt(math) + parseInt(science) + parseInt(english) + parseInt(history)) / 4;
    const risk = average < 50 ? "High" : "Low";

    const newStudent = {
      id: students.length + 1,
      name,
      collegeId,
      email,
      risk,
      math,
      science,
      english,
      history,
      improvement_notes: "",
    };

    students.push(newStudent);

    router.push("/admin-dashboard");
  };

  return (
    <div>
      <Header />
      <main className={styles.main}>
        <h1 className={styles.title}>Add New Student</h1>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label htmlFor="name">Student Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="collegeId">College ID</label>
            <input
              type="text"
              id="collegeId"
              value={collegeId}
              onChange={(e) => setCollegeId(e.target.value)}
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className={styles.marksGroup}>
            <div className={styles.inputGroup}>
              <label htmlFor="math">Math</label>
              <input
                type="number"
                id="math"
                value={math}
                onChange={(e) => setMath(e.target.value)}
                required
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="science">Science</label>
              <input
                type="number"
                id="science"
                value={science}
                onChange={(e) => setScience(e.target.value)}
                required
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="english">English</label>
              <input
                type="number"
                id="english"
                value={english}
                onChange={(e) => setEnglish(e.target.value)}
                required
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="history">History</label>
              <input
                type="number"
                id="history"
                value={history}
                onChange={(e) => setHistory(e.target.value)}
                required
              />
            </div>
          </div>
          <button type="submit" className={styles.button}>Upload Student</button>
        </form>
      </main>
    </div>
  );
}
