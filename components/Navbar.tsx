import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <a href="/" className={styles.logo}>
          <span className={styles.logoIcon}>🌽</span>
          <span className={styles.logoText}>maiz</span>
        </a>
        <div className={styles.actions}>
          <button className={styles.iconBtn} aria-label="Cart">🛒</button>
          <button className={styles.iconBtn} aria-label="Account">👤</button>
          <button className={styles.loginBtn}>Login</button>
        </div>
      </div>
    </nav>
  );
}
