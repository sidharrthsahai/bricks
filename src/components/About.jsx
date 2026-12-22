import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

export default function About({ profile }) {
  return (
    <section className="section" id="about">
      <SectionHeading index="01" eyebrow="About" title={<>A little about <em className="serif">me</em></>} />
      <div className="about-grid">
        <div className="about-text">
          {profile.about.map((p, i) => (
            <Reveal key={i} delay={i * 0.1} as="p">{p}</Reveal>
          ))}
        </div>
        <div className="stats">
          {profile.stats.map((s, i) => (
            <Reveal key={s.label} delay={0.1 + i * 0.1} className="stat card">
              <span className="stat-value gradient-text">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
