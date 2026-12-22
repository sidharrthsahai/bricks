import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function CommandPalette({ profile }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);

  const commands = useMemo(() => [
    { group: 'Navigate', label: 'About', run: () => go('#about') },
    { group: 'Navigate', label: 'Work', run: () => go('#work') },
    { group: 'Navigate', label: 'Experience', run: () => go('#experience') },
    { group: 'Navigate', label: 'Contact', run: () => go('#contact') },
    { group: 'Actions', label: 'Copy email', run: () => navigator.clipboard?.writeText(profile.email) },
    { group: 'Actions', label: 'Open résumé', run: () => window.open(profile.resumeUrl, '_blank') },
    ...profile.socials.map((s) => ({ group: 'Socials', label: s.label, run: () => window.open(s.url, '_blank') })),
  ], [profile]);

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-palette', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-palette', onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const run = (cmd) => {
    setOpen(false);
    cmd?.run();
  };

  const onInputKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, filtered.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === 'Enter') run(filtered[active]);
  };

  let lastGroup = null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            className="palette"
            role="dialog"
            aria-label="Command menu"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={onInputKey}
              placeholder="Type a command or search…"
            />
            <ul>
              {filtered.length === 0 && <li className="palette-empty">No results</li>}
              {filtered.map((c, i) => {
                const header = c.group !== lastGroup ? c.group : null;
                lastGroup = c.group;
                return (
                  <li key={c.group + c.label}>
                    {header && <div className="palette-group">{header}</div>}
                    <button
                      className={i === active ? 'is-active' : ''}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => run(c)}
                    >
                      {c.label}
                      <span>↵</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function go(hash) {
  document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
}
