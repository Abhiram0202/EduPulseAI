import Link from "next/link";
import Image from "next/image";
import styles from "../styles/Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link href="/admin-dashboard" legacyBehavior>
          <a>
            <span className={styles.logoText}>MP</span>
            <span className={styles.subtext}>Management Portal</span>
          </a>
        </Link>
      </div>
      <nav className={styles.nav}>
        <Link href="/admin-dashboard" legacyBehavior>
          <a className={styles.navLink}>Admin Dashboard</a>
        </Link>
        <Link href="/new-student-form" legacyBehavior>
          <a className={styles.navLink}>New Student Form</a>
        </Link>
        <Link href="/student-table" legacyBehavior>
          <a className={styles.navLink}>Student Table</a>
        </Link>
      </nav>
      <div className={styles.logout}>
        <Link href="/" legacyBehavior>
          <a title="Logout">
            <Image src="/log-out.svg" alt="logout icon" width={24} height={24} />
          </a>
        </Link>
      </div>
    </header>
  );
}
