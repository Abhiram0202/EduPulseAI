
import { useState } from "react";
import { useRouter } from "next/router";
import styles from "../styles/Login.module.css";
import Image from "next/image";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      if (username === "admin" && password === "admin") {
        router.push("/admin-dashboard");
      } else {
        setError("Invalid username or password");
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <div className={styles.loginBox}>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>Admin Portal</p>
          <form onSubmit={handleLogin}>
            <div className={styles.inputGroup}>
              <span className={styles.icon}>
                <Image src="/user.svg" alt="user icon" width={20} height={20} />
              </span>
              <input
                type="text"
                id="username"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className={styles.inputGroup}>
              <span className={styles.icon}>
                <Image src="/lock.svg" alt="lock icon" width={20} height={20} />
              </span>
              <input
                type="password"
                id="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {loading && <div className={styles.loader}></div>}
            {error && <p className={styles.error}>{error}</p>}
            <button type="submit" className={styles.button} disabled={loading}>
              {loading ? "Logging in..." : "Log In"}
            </button>
          </form>
        </div>
      </div>
      <div className={styles.right}>
        <Image src="/file.svg" alt="illustration" className={styles.illustration} width={400} height={400} />
        <h2>Student Risk Management</h2>
        <p>Monitor and mitigate student risks with our powerful and intuitive platform.</p>
      </div>
    </div>
  );
}
