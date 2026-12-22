import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const links = ['About', 'Work', 'Experience', 'Contact'];

export default function Nav({ profile }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openPalette = () => window.dispatchEvent(new Event('open-palette'));

  return (
    <motion.header
      className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <a href="#top" className="nav-logo">
        <span className="logo-mark">{profile.initials}</span>
      </a>
      <nav className="nav-links">
        {links.map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>
        ))}
      </nav>
      <button className="kbd-btn" onClick={openPalette} aria-label="Open command menu">
        <kbd>⌘</kbd><kbd>K</kbd>
      </button>
    </motion.header>
  );
}
