import { useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Magnetic from './Magnetic.jsx';

export default function Contact({ profile }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', msg: '' });

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();

    // No Formspree ID set: open the visitor's email app with the message pre-filled.
    if (!profile.formspreeId) {
      const subject = encodeURIComponent(`Hello from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus({ state: 'sending', msg: '' });
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Something went wrong. Try emailing me directly.');
      setStatus({ state: 'sent', msg: "Thanks! I'll get back to you soon." });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ state: 'error', msg: err.message });
    }
  };

  return (
    <section className="section" id="contact">
      <SectionHeading index="04" eyebrow="Contact" title={<>Let's build something <em className="serif">together</em></>} />
      <div className="contact-grid">
        <Reveal className="contact-info">
          <p>Have a project, role, or idea in mind? My inbox is always open.</p>
          <a href={`mailto:${profile.email}`} className="big-email gradient-text">{profile.email}</a>
          <ul className="socials">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noreferrer">{s.label} <span>↗</span></a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} as="form" className="contact-form card" onSubmit={submit}>
          <label>
            <span>Name</span>
            <input value={form.name} onChange={update('name')} required placeholder="Jane Doe" />
          </label>
          <label>
            <span>Email</span>
            <input type="email" value={form.email} onChange={update('email')} required placeholder="jane@company.com" />
          </label>
          <label>
            <span>Message</span>
            <textarea rows={5} value={form.message} onChange={update('message')} required placeholder="Tell me about your project…" />
          </label>
          <Magnetic strength={0.2}>
            <button className="btn btn--primary" disabled={status.state === 'sending'}>
              {status.state === 'sending' ? 'Sending…' : 'Send message'} <span>→</span>
            </button>
          </Magnetic>
          {status.msg && <p className={`form-status form-status--${status.state}`}>{status.msg}</p>}
        </Reveal>
      </div>
    </section>
  );
}
