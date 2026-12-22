import { useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

function initials(name) {
  return name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

function Logo({ src, name, full }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <span className="logo-tile logo-tile--mono" aria-hidden>{initials(name)}</span>;
  }
  return (
    <span className={`logo-tile ${full ? 'logo-tile--full' : ''}`}>
      <img src={src} alt={`${name} logo`} loading="lazy" onError={() => setFailed(true)} />
    </span>
  );
}

export default function Experience({ items }) {
  return (
    <section className="section" id="experience">
      <SectionHeading index="03" eyebrow="Experience" title={<>Where I've <em className="serif">been</em></>} />
      <ol className="timeline">
        {items.map((item, i) => (
          <Reveal as="li" key={item.company + i} delay={i * 0.08} className="timeline-item">
            <span className="mono timeline-period">{item.period}</span>
            <div className="timeline-main">
              <Logo src={item.logo} name={item.company} full={item.logoFull} />
              <div>
                <h3>{item.role} <span className="at">@ {item.company}</span></h3>
                <p>{item.summary}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
