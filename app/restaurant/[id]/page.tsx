'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import styles from './restaurant.module.css';
import { CartItem, MenuItem } from '@/types';

const menuItems: MenuItem[] = [
  { id: '1', name: 'Caprice', description: 'tomato sauce, cheese, ham, mushrooms, oregano', price: 1500, originalPrice: 2000, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=120&h=80&fit=crop', category: 'Pizza' },
  { id: '2', name: "Children's Pizza - Large", description: 'tomato sauce, cheese, ham, olives', price: 2100, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=120&h=80&fit=crop', category: 'Pizza' },
  { id: '3', name: 'Cheese Pizza', description: 'tomato sauce, cheese, ham, mushrooms, oregano', price: 2300, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=120&h=80&fit=crop', category: 'Pizza' },
  { id: '4', name: 'Double Cheese', description: 'tomato sauce, cheese, ham, olives', price: 1350, image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=120&h=80&fit=crop', category: 'Pizza' },
  { id: '5', name: 'Caprice', description: 'tomato sauce, cheese, ham, mushrooms, oregano', price: 1500, originalPrice: 2000, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=120&h=80&fit=crop', category: 'Cold Appetizers' },
  { id: '6', name: "Children's Pizza - Large", description: 'tomato sauce, cheese, ham, olives', price: 2100, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=120&h=80&fit=crop', category: 'Cold Appetizers' },
  { id: '7', name: 'Cheese Pizza', description: 'tomato sauce, cheese, ham, mushrooms, oregano', price: 2300, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=120&h=80&fit=crop', category: 'Cold Appetizers' },
  { id: '8', name: 'Double Cheese', description: 'tomato sauce, cheese, ham, olives', price: 1350, image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=120&h=80&fit=crop', category: 'Cold Appetizers' },
];

const categories = ['Pizza', 'Cold Appetizers', 'Beverages', 'Menu'];

export default function RestaurantPage() {
  const [activeTab, setActiveTab] = useState('Menu');
  const [activeCategory, setActiveCategory] = useState('Pizza');
  const [orderType, setOrderType] = useState('Delivery');
  const [cart, setCart] = useState<CartItem[]>([{ id: '2', name: 'Crunch Bites', price: 2100, quantity: 1, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=60&h=60&fit=crop' }]);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) {
        return prev.map(c => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, quantity: 1, image: item.image }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === id);
      if (existing && existing.quantity > 1) {
        return prev.map(c => c.id === id ? { ...c, quantity: c.quantity - 1 } : c);
      }
      return prev.filter(c => c.id !== id);
    });
  };

  const getItemQuantity = (id: string) => {
    const item = cart.find(c => c.id === id);
    return item ? item.quantity : 0;
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const serviceFee = 10;
  const vat = 100;
  const total = subtotal + serviceFee + vat;

  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.container}>
        <div className={styles.breadcrumb}>
          <a href="/">Home</a>
          <span> &rsaquo; </span>
          <span>Fuòco</span>
        </div>

        <div className={styles.restaurantHeader}>
          <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=160&h=120&fit=crop" alt="Restaurant" className={styles.restaurantImg} />
          <div className={styles.restaurantInfo}>
            <div className={styles.ratingRow}>
              <div className={styles.stars}>★★★★★</div>
              <span className={styles.ratingText}>Awesome (4.7)</span>
            </div>
            <h1 className={styles.restaurantName}>Fuòco</h1>
            <p className={styles.cuisine}>European & Italian Cuisine</p>
            <div className={styles.locationRow}>
              <span className={styles.locationIcon}>📍</span>
              <span>Islamabad</span>
              <button className={styles.shareBtn}>↑ Share</button>
              <button className={styles.saveBtn}>♥ Save</button>
            </div>
          </div>
        </div>

        <div className={styles.tabsBar}>
          {['Menu', 'Reserve Table', 'Restaurant Info'].map(tab => (
            <button
              key={tab}
              className={`${styles.tabBtn} ${activeTab === tab ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab)}
            >{tab}</button>
          ))}
        </div>

        <div className={styles.mainContent}>
          <div className={styles.menuSection}>
            <div className={styles.categoryTabs}>
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`${styles.catTab} ${activeCategory === cat ? styles.catActive : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >{cat}</button>
              ))}
            </div>

            <h2 className={styles.sectionTitle}>{activeCategory}</h2>
            <div className={styles.menuGrid}>
              {filteredItems.map(item => {
                const qty = getItemQuantity(item.id);
                return (
                  <div key={item.id} className={styles.menuItem}>
                    <img src={item.image} alt={item.name} className={styles.menuItemImg} />
                    <div className={styles.menuItemInfo}>
                      <h3 className={styles.menuItemName}>{item.name}</h3>
                      <p className={styles.menuItemDesc}>{item.description}</p>
                      <div className={styles.menuItemPrice}>
                        <span className={styles.price}>Rs. {item.price.toLocaleString()}</span>
                        {item.originalPrice && <span className={styles.originalPrice}>Rs. {item.originalPrice.toLocaleString()}</span>}
                      </div>
                    </div>
                    <div className={styles.addControl}>
                      {qty > 0 ? (
                        <div className={styles.qtyControl}>
                          <button onClick={() => removeFromCart(item.id)} className={styles.qtyBtn}>−</button>
                          <span className={styles.qtyNum}>{qty}</span>
                          <button onClick={() => addToCart(item)} className={styles.qtyBtn}>+</button>
                        </div>
                      ) : (
                        <button onClick={() => addToCart(item)} className={styles.addBtn}>+</button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={styles.cartSection}>
            <div className={styles.orderTypeTabs}>
              {['Delivery', 'Dine In', 'PickUp'].map(type => (
                <button
                  key={type}
                  className={`${styles.orderTypeBtn} ${orderType === type ? styles.orderTypeActive : ''}`}
                  onClick={() => setOrderType(type)}
                >{type}</button>
              ))}
            </div>

            <h3 className={styles.yourItems}>Your Items</h3>
            {cart.map(item => (
              <div key={item.id} className={styles.cartItem}>
                <img src={item.image} alt={item.name} className={styles.cartItemImg} />
                <div className={styles.cartItemInfo}>
                  <p className={styles.cartItemName}>{item.name}</p>
                  <p className={styles.cartItemQty}>Quantity: {item.quantity}</p>
                  <p className={styles.cartItemPrice}>Rs. {(item.price * item.quantity).toLocaleString()}</p>
                </div>
                <div className={styles.cartQtyControl}>
                  <button onClick={() => removeFromCart(item.id)} className={styles.qtyBtn}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => addToCart({ id: item.id, name: item.name, description: '', price: item.price, image: item.image, category: '' })} className={styles.qtyBtn}>+</button>
                </div>
              </div>
            ))}

            <div className={styles.priceSummary}>
              <div className={styles.priceRow}>
                <span>Subtotal</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className={styles.priceRow}>
                <span>Service Fee</span>
                <span>Rs. {serviceFee}</span>
              </div>
              <div className={styles.priceRow}>
                <span>VAT</span>
                <span>Rs. {vat}</span>
              </div>
              <div className={`${styles.priceRow} ${styles.totalRow}`}>
                <span>Total</span>
                <span className={styles.totalAmount}>Rs. {total.toLocaleString()}</span>
              </div>
            </div>
            <a href="/checkout">
              <button className={styles.confirmBtn}>Confirm Payment & Address</button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
