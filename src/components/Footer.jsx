import { useEffect, useState } from 'react';

export default function Footer({ profile }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="footer">
      <div className="footer-giant" aria-hidden>{profile.name}</div>
      <div className="footer-bar">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="mono">Local time {time}</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
