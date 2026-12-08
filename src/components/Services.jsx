import React from 'react';
import styles from './Services.module.css';

const SERVICES = [
  {
    title: 'Business documentation',
    description: 'Understand agreements and document requirements.',
  },
  {
    title: 'Contract review',
    description: 'Prepare questions for a focused contract discussion.',
  },
  {
    title: 'Legal consultation',
    description: 'Identify the next step for your legal inquiry.',
  },
];

export default function Services() {
  return (
    <section id="services" className={styles.services} aria-labelledby="services-title">
      <div className={styles.inner}>
        <h2 id="services-title" className={styles.heading}>How we can help</h2>
        <ul className={styles.grid}>
          {SERVICES.map((service) => (
            <li key={service.title} className={styles.card}>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardText}>{service.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
