import './Footer.css';

const FOOTER_LINKS = {
  Company:  ['Services', 'About us', 'Support', 'Contact Us'],
  Legal:    ['Privacy policy', 'Terms & Condition'],
  Location: ['Nigeria', 'United State'],
};

const SOCIAL_ICONS = ['𝕏', '📘', '📸', '💬'];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">

        {/* Brand column */}
        <div className="footer__brand">
          <div className="footer__logo">Extricator.</div>
          <p className="footer__tagline">
            Join the Ranks of Visionary Collectors and Own a Piece of History
          </p>
          <div className="footer__socials">
            {SOCIAL_ICONS.map((icon, i) => (
              <div key={i} className="footer__social-icon">{icon}</div>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
          <div key={heading} className="footer__col">
            <div className="footer__col-heading">{heading}</div>
            {links.map(link => (
              <span key={link} className="footer__link">{link}</span>
            ))}
          </div>
        ))}

      </div>

      <div className="footer__bottom">
        Copyright © 2025 Extricator
      </div>
    </footer>
  );
}
