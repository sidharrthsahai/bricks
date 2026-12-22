import { motion } from 'framer-motion';
import Magnetic from './Magnetic.jsx';

const ease = [0.16, 1, 0.3, 1];

function SplitWord({ word, delay }) {
  return (
    <span className="split-word" aria-hidden>
      {word.split('').map((ch, i) => (
        <motion.span
          key={i}
          initial={{ y: '110%', rotate: 8 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: delay + i * 0.035, ease }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero({ profile }) {
  const [first, ...rest] = profile.name.split(' ');
  const last = rest.join(' ');

  return (
    <section className="hero" id="top">
      <motion.div
        className="status-pill"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease }}
      >
        <span className="pulse" /> {profile.availability}
      </motion.div>

      <h1 className="hero-title" aria-label={profile.name}>
        <SplitWord word={first} delay={0.3} />
        <span className="hero-title-last">
          <SplitWord word={last} delay={0.55} />
        </span>
      </h1>

      <motion.div
        className="hero-sub"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1, ease }}
      >
        <p>
          <span className="serif">{profile.role}</span> based in {profile.location}.{' '}
          {profile.tagline}
        </p>
        <div className="hero-ctas">
          <Magnetic>
            <a href="#work" className="btn btn--primary">See my work <span>↘</span></a>
          </Magnetic>
          <Magnetic>
            <a href={profile.resumeUrl} className="btn btn--ghost" target="_blank" rel="noreferrer">
              Résumé
            </a>
          </Magnetic>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <span className="mono">scroll</span>
        <span className="scroll-line" />
      </motion.a>
    </section>
  );
}
