'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import styles from './checkout.module.css';
import { CartItem } from '@/types';

export default function CheckoutPage() {
  const [orderType, setOrderType] = useState('Delivery');
  const [paymentMethod, setPaymentMethod] = useState('mastercard');
  const [selectedTip, setSelectedTip] = useState(50);
  const [saveInfo, setSaveInfo] = useState(false);
  const [saveCard, setSaveCard] = useState(false);

  const cart: CartItem[] = [
    { id: '1', name: 'Crunch Bites', price: 2100, quantity: 1, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=60&h=60&fit=crop' },
    { id: '2', name: 'Crunch Bites', price: 2100, quantity: 1, image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=60&h=60&fit=crop' },
  ];

  const tips = [50, 100, 150, 200];
  const subtotal = 3000;
  const serviceFee = 50;
  const vat = 50;
  const total = subtotal + serviceFee + vat;

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.container}>
        <div className={styles.breadcrumb}>
          <a href="/">Home</a>
          <span> &rsaquo; </span>
          <a href="/restaurant/1">Fuòco</a>
          <span> &rsaquo; </span>
          <span>Checkout</span>
        </div>

        <div className={styles.orderTypeTabs}>
          {['Delivery', 'Dine In', 'PickUp'].map(type => (
            <button
              key={type}
              className={`${styles.orderTypeBtn} ${orderType === type ? styles.orderTypeActive : ''}`}
              onClick={() => setOrderType(type)}
            >{type}</button>
          ))}
        </div>

        <div className={styles.mainContent}>
          <div className={styles.leftSection}>
            <div className={styles.servingTime}>
              <span className={styles.deliveryIcon}>{orderType === 'Delivery' ? '🛵' : '🍽️'}</span>
              <div>
                <p className={styles.servingLabel}>Estimated Serving time</p>
                <p className={styles.servingValue}>45 mins</p>
              </div>
            </div>

            <div className={styles.formCard}>
              <h2 className={styles.formTitle}>Personal Details</h2>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Name</label>
                  <input type="text" placeholder="John Doe" className={styles.input} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Enter Number</label>
                  <input type="text" placeholder="+92 313 6589 569" className={styles.input} />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Email</label>
                <input type="email" placeholder="example@gmail.com" className={styles.input} />
              </div>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" checked={saveInfo} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSaveInfo(e.target.checked)} />
                <span>Save my information for next time. or <a href="#" className={styles.signInLink}>Sign in</a></span>
              </label>

              <h2 className={styles.formTitle} style={{ marginTop: '24px' }}>Select A Payment Method</h2>
              <div className={styles.paymentOption}>
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="payment"
                    value="mastercard"
                    checked={paymentMethod === 'mastercard'}
                    onChange={() => setPaymentMethod('mastercard')}
                  />
                  <span>Mastercard</span>
                  <span className={styles.cardSuffix}>1234 **** **** ***2</span>
                </label>
                <div className={styles.mastercardIcon}>🟠🔴</div>
              </div>
              <div className={styles.paymentOption}>
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="payment"
                    value="cash"
                    checked={paymentMethod === 'cash'}
                    onChange={() => setPaymentMethod('cash')}
                  />
                  <span>Pay In Cash</span>
                </label>
              </div>

              <h2 className={styles.formTitle} style={{ marginTop: '24px' }}>Add Credit/Debit Card</h2>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Card No</label>
                  <input type="text" placeholder="John Doe" className={styles.input} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Expiry Date</label>
                  <input type="text" placeholder="+92 313 6589 569" className={styles.input} />
                </div>
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>CVC</label>
                  <input type="text" placeholder="256" className={styles.input} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Card Holder Name</label>
                  <input type="text" placeholder="Abdul Salam" className={styles.input} />
                </div>
              </div>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" checked={saveCard} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSaveCard(e.target.checked)} />
                <span>Save this card for faster checkout next time.</span>
              </label>

              <button className={styles.proceedBtn}>Proceed</button>
            </div>
          </div>

          <div className={styles.cartSection}>
            <h3 className={styles.yourItems}>Your Items</h3>
            {cart.map(item => (
              <div key={item.id} className={styles.cartItem}>
                <img src={item.image} alt={item.name} className={styles.cartItemImg} />
                <div className={styles.cartItemInfo}>
                  <p className={styles.cartItemName}>{item.name}</p>
                  <p className={styles.cartItemQty}>Quantity: {item.quantity}</p>
                  <p className={styles.cartItemPrice}>Rs. {item.price.toLocaleString()}</p>
                </div>
                <div className={styles.qtyControl}>
                  <button className={styles.qtyBtn}>−</button>
                  <span>{item.quantity}</span>
                  <button className={styles.qtyBtn}>+</button>
                </div>
              </div>
            ))}

            <div className={styles.tipSection}>
              <p className={styles.tipLabel}>Would You Like to Add a Tip?</p>
              <div className={styles.tipButtons}>
                {tips.map(tip => (
                  <button
                    key={tip}
                    className={`${styles.tipBtn} ${selectedTip === tip ? styles.tipActive : ''}`}
                    onClick={() => setSelectedTip(tip)}
                  >PKR {tip}</button>
                ))}
              </div>
            </div>

            <div className={styles.priceSummary}>
              <div className={styles.priceRow}>
                <span>Subtotal</span>
                <span className={styles.priceRed}>PKR {subtotal.toLocaleString()}</span>
              </div>
              <div className={styles.priceRow}>
                <span>Service Fee</span>
                <span className={styles.priceRed}>PKR {serviceFee}</span>
              </div>
              <div className={styles.priceRow}>
                <span>VAT</span>
                <span className={styles.priceRed}>PKR {vat}</span>
              </div>
              <div className={`${styles.priceRow} ${styles.totalRow}`}>
                <span>Total</span>
                <span className={styles.priceRed}>PKR {total.toLocaleString()}</span>
              </div>
            </div>
            <button className={styles.checkoutBtn}>Proceed To Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
}
