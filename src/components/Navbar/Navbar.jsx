import { useState, useEffect } from 'react';
import './Navbar.css';

const NAV_LINKS = ['Home', 'Gallery', 'Roadmap'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__logo">Extricator.</div>
      <div className="navbar__links">
        {NAV_LINKS.map(link => (
          <span key={link} className="navbar__link">{link}</span>
        ))}
      </div>
      <div className="navbar__spacer" />
    </nav>
  );
}
