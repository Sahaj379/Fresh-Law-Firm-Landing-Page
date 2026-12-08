import React from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>LEGAL SERVICES</p>
          <h1 id="hero-title" className={styles.title}>
            Clarity for your next legal step.
          </h1>
          <p className={styles.body}>
            Explore our service areas and register your interest in a consultation.
          </p>
          <a className={styles.cta} href="#registration">Register interest</a>
        </div>
        <img
          className={styles.art}
          src="/assets/legal_illustration.svg"
          alt="Documents and balanced scales illustration"
          width="540"
          height="330"
        />
      </div>
    </section>
  );
}
