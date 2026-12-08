import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.name}>Fresh Law Firm India</p>
        <p className={styles.note}>General information • No legal advice</p>
      </div>
    </footer>
  );
}
