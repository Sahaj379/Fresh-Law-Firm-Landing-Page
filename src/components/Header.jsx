import React, { useState } from 'react';
import styles from './Header.module.css';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#registration', label: 'Registration' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') setIsMenuOpen(false);
  };

  return (
    <header className={styles.header} onKeyDown={handleKeyDown}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#home">
          <img
            className={styles.logo}
            src="/assets/logo.svg"
            alt="Fresh Law Firm India"
            width="210"
            height="48"
          />
        </a>
        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          Menu
        </button>
        <nav
          id="primary-navigation"
          className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}
          aria-label="Primary"
        >
          <ul className={styles.list}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a className={styles.link} href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
