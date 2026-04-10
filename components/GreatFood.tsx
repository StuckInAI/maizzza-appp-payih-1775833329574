import styles from './GreatFood.module.css';
import { TopListItem } from '@/types';

const goingOnTop: TopListItem[] = [
  { id: '1', name: 'The Garden Park', cuisine: 'Coffee Shop & Rooftop', rating: 4.5, reviewCount: '2.5k', image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=60&h=50&fit=crop' },
  { id: '2', name: 'Jasmine Restaurant', cuisine: 'Chinese Restaurant', rating: 4.3, reviewCount: '1.8k', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=60&h=50&fit=crop' },
  { id: '3', name: 'Urban Feast', cuisine: 'Contemporary Cuisine', rating: 4.4, reviewCount: '2.1k', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=60&h=50&fit=crop' },
  { id: '4', name: 'Saffron Haze', cuisine: 'Indian Restaurant', rating: 4.6, reviewCount: '3k', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=60&h=50&fit=crop' },
];

const hotOnMaiz: TopListItem[] = [
  { id: '5', name: 'Royal Bites', cuisine: 'Multi Cuisine', rating: 4.7, reviewCount: '4.2k', image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=60&h=50&fit=crop' },
  { id: '6', name: 'Fina Kung Pao', cuisine: 'Chinese Restaurant', rating: 4.4, reviewCount: '2.9k', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=60&h=50&fit=crop' },
  { id: '7', name: 'Smokehouse', cuisine: 'BBQ Restaurant', rating: 4.6, reviewCount: '3.5k', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=60&h=50&fit=crop' },
  { id: '8', name: 'The Food District', cuisine: 'Food Court', rating: 4.2, reviewCount: '1.5k', image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=60&h=50&fit=crop' },
];

const mostReviewed: TopListItem[] = [
  { id: '9', name: 'Numero Grill', cuisine: 'Grill Restaurant', rating: 4.9, reviewCount: '8.1k', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=60&h=50&fit=crop' },
  { id: '10', name: 'Spiceman Hut', cuisine: 'Pakistani Restaurant', rating: 4.5, reviewCount: '5.2k', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=60&h=50&fit=crop' },
  { id: '11', name: 'The Daily Grind', cuisine: 'Cafe & Bakery', rating: 4.7, reviewCount: '6.8k', image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=60&h=50&fit=crop' },
  { id: '12', name: 'Eldorado Cafe', cuisine: 'European Cafe', rating: 4.6, reviewCount: '4.4k', image: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=60&h=50&fit=crop' },
];

function TopList({ items, label, icon }: { items: TopListItem[]; label: string; icon: string }) {
  return (
    <div className={styles.list}>
      <div className={styles.listHeader}>
        <span className={styles.listIcon}>{icon}</span>
        <h3 className={styles.listTitle}>{label}</h3>
      </div>
      {items.map(item => (
        <div key={item.id} className={styles.listItem}>
          <img src={item.image} alt={item.name} className={styles.listImg} />
          <div className={styles.listInfo}>
            <p className={styles.listName}>{item.name}</p>
            <p className={styles.listCuisine}>{item.cuisine}</p>
            <div className={styles.listRating}>
              <span className={styles.star}>★</span>
              <span>{item.rating}</span>
              <span className={styles.reviews}>• {item.reviewCount} Reviews</span>
            </div>
          </div>
          <button className={styles.heartBtn}>♡</button>
        </div>
      ))}
      <button className={styles.viewAllBtn}>View All</button>
    </div>
  );
}

export default function GreatFood() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.headerSection}>
          <h2 className={styles.mainTitle}>Great food is closer than you think</h2>
          <p className={styles.subtitle}>Explore delicious cuisines and order from top-rated restaurants.</p>
        </div>
        <div className={styles.listsGrid}>
          <TopList items={goingOnTop} label="Going On Top" icon="⚡" />
          <TopList items={hotOnMaiz} label="Hot On Maiz" icon="🔥" />
          <TopList items={mostReviewed} label="Most Reviewed" icon="⭐" />
        </div>
      </div>
    </section>
  );
}
