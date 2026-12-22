import { useRef } from 'react';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

function ProjectCard({ project, index }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    el.style.setProperty('--rx', `${(0.5 - py) * 6}deg`);
    el.style.setProperty('--ry', `${(px - 0.5) * 6}deg`);
  };
  const onLeave = () => {
    ref.current.style.setProperty('--rx', '0deg');
    ref.current.style.setProperty('--ry', '0deg');
  };

  return (
    <Reveal delay={(index % 3) * 0.08} className={`project-wrap ${project.featured ? 'project-wrap--wide' : ''}`}>
      <article ref={ref} className="project card" onPointerMove={onMove} onPointerLeave={onLeave}>
        <div className="project-top">
          <span className="mono project-index">{String(index + 1).padStart(2, '0')}</span>
          <div className="project-links">
            {project.repo && <a href={project.repo} target="_blank" rel="noreferrer">Code</a>}
            {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="arrow-link">↗</a>}
          </div>
        </div>
        <div className="project-visual" aria-hidden>
          <div className="orb" style={{ '--hue': (index * 67) % 360 }} />
        </div>
        <div className="project-body">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <ul className="tags">
            {project.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects({ projects }) {
  return (
    <section className="section" id="work">
      <SectionHeading index="02" eyebrow="Selected work" title={<>Things I've <em className="serif">built</em></>} />
      <div className="bento">
        {projects.map((p, i) => <ProjectCard key={p.title + i} project={p} index={i} />)}
      </div>
    </section>
  );
}
