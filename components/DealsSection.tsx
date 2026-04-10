import styles from './DealsSection.module.css';

const deals = [
  { id: '1', title: 'Upto 40% off with categories', desc: 'Explore deals on flavours from top-rated restaurants.', bgColor: '#2d6a3a', tag: 'DEAL' },
  { id: '2', title: 'Exclusive discounts', desc: 'Exclusive discount on every order and beverages when dine for just Rs. 899', bgColor: '#1a1a2e', tag: 'EXCLUSIVE' },
  { id: '3', title: 'Rs. 899', desc: 'Special meal deal at your favorite restaurant', bgColor: '#c0392b', tag: 'HOT DEAL' },
  { id: '4', title: 'MyCrush', desc: 'MyCrush matches you with your favorite restaurants through Maiz', bgColor: '#2ecc71', tag: 'NEW' },
];

export default function DealsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.title}>Deals, Discounts & Partner Offers</h2>
          <a href="#" className={styles.viewAll}>View All</a>
        </div>
        <div className={styles.grid}>
          {deals.map(deal => (
            <div
              key={deal.id}
              className={styles.dealCard}
              style={{ background: deal.bgColor }}
            >
              <span className={styles.dealTag}>{deal.tag}</span>
              <h3 className={styles.dealTitle}>{deal.title}</h3>
              <p className={styles.dealDesc}>{deal.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
