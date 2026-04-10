import styles from './TopRestaurants.module.css';
import { Restaurant } from '@/types';

const restaurants: Restaurant[] = [
  { id: '1', name: 'Fuòco', cuisine: 'European & Italian Cuisine', location: 'Islamabad', rating: 4.8, reviewCount: 340, image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=220&h=150&fit=crop' },
  { id: '2', name: 'Bistro Noir', cuisine: 'French Cuisine', location: 'Islamabad', rating: 4.7, reviewCount: 280, image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=220&h=150&fit=crop' },
  { id: '3', name: 'Ginosento', cuisine: 'Italian Cuisine', location: 'Islamabad', rating: 4.6, reviewCount: 210, image: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=220&h=150&fit=crop' },
  { id: '4', name: 'The Carnivore', cuisine: 'British Restaurant', location: 'Islamabad', rating: 4.5, reviewCount: 190, image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=220&h=150&fit=crop' },
];

export default function TopRestaurants() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.title}>Top Restaurants Near You</h2>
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
                <button className={styles.heartBtn}>♡</button>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardMeta}>
                  <span className={styles.admired}>Admired</span>
                </div>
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
