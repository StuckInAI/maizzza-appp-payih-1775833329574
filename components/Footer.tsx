import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>🌽</span>
            <span className={styles.logoText}>maiz</span>
          </div>
          <p className={styles.brandDesc}>
            Maiz helps you find the best restaurants, order food online, and reserve your favourite table. We connect you with flavours and restaurants of all varieties.
          </p>
        </div>

        <div className={styles.linksCol}>
          <h4 className={styles.colTitle}>Helpful Links</h4>
          <ul className={styles.linkList}>
            <li><a href="#">Reviews</a></li>
            <li><a href="#">For Profiles</a></li>
            <li><a href="#">Bookings</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Add Listing</a></li>
          </ul>
        </div>

        <div className={styles.linksCol}>
          <h4 className={styles.colTitle}>Contact Us</h4>
          <ul className={styles.linkList}>
            <li>Office address in Islamabad</li>
            <li>+92 (313) 456</li>
            <li>info@maizapp.com</li>
          </ul>
          <div className={styles.paymentIcons}>
            <span className={styles.payIcon}>💳</span>
            <span className={styles.payIcon}>🏦</span>
            <span className={styles.payIcon}>💰</span>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>© Maiz 2024. All Rights Reserved.</p>
        <div className={styles.socialIcons}>
          <a href="#" className={styles.socialIcon}>📘</a>
          <a href="#" className={styles.socialIcon}>📷</a>
          <a href="#" className={styles.socialIcon}>🐦</a>
        </div>
      </div>
    </footer>
  );
}
