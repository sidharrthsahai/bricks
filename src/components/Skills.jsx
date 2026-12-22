export default function Skills({ skills }) {
  const half = Math.ceil(skills.length / 2);
  const rows = [skills.slice(0, half), skills.slice(half)];

  return (
    <section className="skills" aria-label="Skills">
      {rows.map((row, r) => (
        <div key={r} className={`marquee ${r % 2 ? 'marquee--reverse' : ''}`}>
          <div className="marquee-track">
            {[...row, ...row].map((s, i) => (
              <span key={i} className="marquee-item">
                {s} <span className="star">✦</span>
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
