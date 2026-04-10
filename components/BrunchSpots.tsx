import styles from './BrunchSpots.module.css';
import { Restaurant } from '@/types';

const restaurants: Restaurant[] = [
  { id: '1', name: 'Fuòco', cuisine: 'European & Italian Cuisine', location: 'Islamabad', rating: 4.8, reviewCount: 340, image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=220&h=150&fit=crop' },
  { id: '2', name: 'Bistro Noir', cuisine: 'French Cuisine', location: 'Islamabad', rating: 4.7, reviewCount: 280, image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=220&h=150&fit=crop', hasOffer: true, offerLabel: 'ON SALE' },
  { id: '3', name: 'Ginosento', cuisine: 'Italian Cuisine', location: 'Islamabad', rating: 4.6, reviewCount: 210, image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=220&h=150&fit=crop', hasOffer: true, offerLabel: 'ON SALE' },
  { id: '4', name: 'The Carnivore', cuisine: 'British Restaurant', location: 'Islamabad', rating: 4.5, reviewCount: 190, image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=220&h=150&fit=crop' },
];

export default function BrunchSpots() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.title}>Brunch Spots</h2>
          <div className={styles.navBtns}>
            <a href="#" className={styles.viewAll}>View All</a>
            <button className={styles.navBtn}>&lt;</button>
            <button className={styles.navBtn}>&gt;</button>
          </div>
        </div>
        <div className={styles.grid}>
          {restaurants.map(r => (
            <a href={`/restaurant/${r.id}`} key={r.id} className={styles.card}>
              <div className={styles.imgWrapper}>
                <img src={r.image} alt={r.name} className={styles.cardImg} />
                {r.offerLabel && <span className={styles.offerBadge}>{r.offerLabel}</span>}
                <button className={styles.heartBtn}>♡</button>
              </div>
              <div className={styles.cardBody}>
                <span className={styles.location}>Islamabad</span>
                <h3 className={styles.cardName}>{r.name}</h3>
                <p className={styles.cardCuisine}>{r.cuisine}</p>
                <div className={styles.ratingRow}>
                  <span className={styles.star}>★</span>
                  <span className={styles.rating}>{r.rating}</span>
                  <span className={styles.reviews}>({r.reviewCount})</span>
                </div>
                <div className={styles.cardBtns}>
                  <button className={styles.orderBtn}>Order Now</button>
                  <button className={styles.reserveBtn}>Reserve Table</button>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
