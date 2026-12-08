import React from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import RegistrationForm from './components/RegistrationForm.jsx';
import Footer from './components/Footer.jsx';
import styles from './App.module.css';

export default function App() {
  return (
    <div className={styles.shell}>
      <a className={styles.skipLink} href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
}
