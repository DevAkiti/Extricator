import { useState } from 'react';
import './CTABanner.css';

export default function CTABanner() {
  const [email, setEmail] = useState('');

  return (
    <section className="cta">
      <div className="cta__glow" />

      <h2 className="cta__title">Sign up for early Alpha</h2>
      <p className="cta__subtitle">
        Subscribe now to get early alpha from our creators and 10X your portfolio
      </p>

      <div className="cta__form">
        <input
          type="email"
          className="cta__input"
          placeholder="Sign up here ..."
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <button className="cta__button">Get early Alpha</button>
      </div>

      <span className="cta__contact">Contact Us</span>
    </section>
  );
}
