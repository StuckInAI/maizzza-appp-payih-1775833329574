import styles from './MaizSpotlight.module.css';
import { SpotlightItem } from '@/types';

const items: SpotlightItem[] = [
  { id: '1', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=160&fit=crop', category: 'Focus', title: 'Discover restaurants to love in Islamabad, All in One Place.', description: 'Our wonderful guide to places you\'ll want to dine tonight - morning, night.' },
  { id: '2', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=160&fit=crop', category: 'Maiz Spotlight', title: 'Discover restaurants to love in Islamabad, All in One Place.', description: 'Our wonderful guide to places you\'ll want to dine tonight - morning, night.' },
  { id: '3', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=160&fit=crop', category: 'Reviews', title: 'Discover restaurants to love in Islamabad, All in One Place.', description: 'Our wonderful guide to places you\'ll want to dine tonight - morning, night.' },
];

export default function MaizSpotlight() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.title}>Maiz Spotlight</h2>
          <a href="#" className={styles.viewAll}>View All</a>
        </div>
        <div className={styles.featured}>
          <div className={styles.featuredImg}>
            <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&h=280&fit=crop" alt="Featured" />
          </div>
          <div className={styles.featuredInfo}>
            <span className={styles.featuredTag}>Maiz Spotlight</span>
            <h3 className={styles.featuredTitle}>Discover restaurants to love in Islamabad, All in One Place.</h3>
            <p className={styles.featuredDesc}>Our wonderful guide to places you&apos;ll want to dine tonight - morning, night.</p>
          </div>
        </div>
        <div className={styles.grid}>
          {items.map(item => (
            <div key={item.id} className={styles.card}>
              <img src={item.image} alt={item.title} className={styles.cardImg} />
              <div className={styles.cardBody}>
                <span className={styles.cardTag}>{item.category}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
