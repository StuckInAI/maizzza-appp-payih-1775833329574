import styles from './RestaurantPlatform.module.css';

export default function RestaurantPlatform() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.textSide}>
          <h2 className={styles.title}>Restaurateurs! Discover The World&apos;s Most Complete Restaurant Platform.</h2>
          <div className={styles.storeBtns}>
            <a href="#" className={styles.storeBtn}>
              <span className={styles.storeLogo}>🍎</span>
              <span>App Store</span>
            </a>
            <a href="#" className={styles.storeBtn}>
              <span className={styles.storeLogo}>▶</span>
              <span>Google Play</span>
            </a>
          </div>
        </div>
        <div className={styles.imgSide}>
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=280&fit=crop"
            alt="Platform"
            className={styles.platformImg}
          />
        </div>
      </div>
    </section>
  );
}
