import Reveal from './Reveal.jsx';

export default function SectionHeading({ index, eyebrow, title }) {
  return (
    <Reveal className="section-heading">
      <span className="eyebrow">
        <span className="mono">{index}</span> — {eyebrow}
      </span>
      <h2>{title}</h2>
    </Reveal>
  );
}
