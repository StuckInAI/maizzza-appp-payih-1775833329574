'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import styles from './reserve.module.css';

const timeSlots = ['6:00 PM', '6:45 PM', '7:00 PM', '7:45 PM', '8:00 PM', '8:00 PM', '8:30 PM', '9:00 PM', '10:00 PM', '10:30 PM'];

export default function ReservePage() {
  const [activeTab, setActiveTab] = useState('Reserve Table');
  const [selectedSlot, setSelectedSlot] = useState('6:00 PM');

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
              <span>📍</span>
              <span>Islamabad</span>
              <button className={styles.shareBtn}>↑ Share</button>
              <button className={styles.saveBtn}>♥ Save</button>
            </div>
          </div>
        </div>

        <div className={styles.tabsBar}>
          {['Menu', 'Reserve Table', 'About Restaurant'].map(tab => (
            <button
              key={tab}
              className={`${styles.tabBtn} ${activeTab === tab ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab)}
            >{tab}</button>
          ))}
        </div>

        <div className={styles.mainContent}>
          <div className={styles.leftSection}>
            <div className={styles.reservationCard}>
              <h2 className={styles.cardTitle}>Reservation Details</h2>
              <div className={styles.selectRow}>
                <div className={styles.selectBox}>
                  <span className={styles.selectIcon}>👤</span>
                  <select className={styles.selectEl}>
                    <option>Guests</option>
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4+</option>
                  </select>
                </div>
                <div className={styles.selectBox}>
                  <span className={styles.selectIcon}>🕐</span>
                  <select className={styles.selectEl}>
                    <option>Time (All Day)</option>
                    <option>Morning</option>
                    <option>Evening</option>
                    <option>Night</option>
                  </select>
                </div>
                <div className={styles.selectBox}>
                  <span className={styles.selectIcon}>📅</span>
                  <select className={styles.selectEl}>
                    <option>Date</option>
                  </select>
                </div>
              </div>

              <h3 className={styles.slotTitle}>Select Slot</h3>
              <div className={styles.slotsGrid}>
                {timeSlots.map((slot, idx) => (
                  <button
                    key={idx}
                    className={`${styles.slotBtn} ${selectedSlot === slot && idx === 0 ? styles.slotActive : ''}`}
                    onClick={() => setSelectedSlot(slot)}
                  >{slot}</button>
                ))}
              </div>

              <button className={styles.proceedBtn}>Proceed</button>
            </div>
          </div>

          <div className={styles.rightSection}>
            <h3 className={styles.infoTitle}>What to know before you go</h3>
            <h4 className={styles.infoSubtitle}>Restaurant&apos;s terms and conditions</h4>
            <p className={styles.infoText}>
              All reservations are subject to our cancellation policy which you can find below. Parties of 2-5 guests: 24hr cancellation policy applies. In case of late cancellation or no-show we will charge a fee of Rs. 100 per person to the card on file. Groups of 6+ guests: 48hr cancellation policy applies to these reservations. In case of late cancellation or no-show we will charge a fee of Rs. 100 per person to the card on file.
            </p>
            <h4 className={styles.infoSubtitle} style={{ marginTop: '16px' }}>Important dining information</h4>
            <p className={styles.infoText}>
              We have a 15 minute grace period. Please call us if you are running later than 15 minutes after your booked time. We may contact you about this booking, so please ensure your email and phone number are up-to-date.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
