import { useCallback, useEffect, useRef, useState } from 'react';
import { ProductPopup } from './components/ProductPopup/ProductPopup';
import './App.css';

// Played back to back, then looped.
const PLAYLIST = [
  { src: '/media/demo-10s.mp4', poster: '/media/demo-10s-poster.jpg' },
  { src: '/media/promo-30s.mp4', poster: '/media/promo-30s-poster.jpg' },
];

// Background UIs to test the popup on. Drop a screenshot of their UI at
// public/backgrounds/their-ui.png and it appears here automatically.
const BACKGROUNDS = [
  { id: 'mine', label: 'My UI', src: '/backgrounds/my-ui.png' },
  { id: 'theirs', label: 'Their UI', src: '/backgrounds/their-ui.png' },
  { id: 'none', label: 'Off', src: '' },
] as const;

export function App() {
  const [bgId, setBgId] = useState<(typeof BACKGROUNDS)[number]['id']>('mine');
  const [hasTheirs, setHasTheirs] = useState(false);
  useEffect(() => {
    fetch('/backgrounds/their-ui.png', { method: 'HEAD' })
      .then((r) => setHasTheirs(r.ok && (r.headers.get('content-type') ?? '').startsWith('image')))
      .catch(() => setHasTheirs(false));
  }, []);
  const bg = BACKGROUNDS.find((b) => b.id === bgId)!;
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(false); // videos start muted
  const [toast, setToast] = useState('');
  const [panel, setPanel] = useState(true);
  const [size, setSize] = useState({ w: innerWidth, h: innerHeight });
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const on = () => setSize({ w: innerWidth, h: innerHeight });
    addEventListener('resize', on);
    return () => removeEventListener('resize', on);
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => setOpen(true), 700);
    return () => clearTimeout(t);
  }, []);

  const onClose = useCallback(() => setOpen(false), []);
  const onCta = useCallback(() => {
    setToast('CTA clicked → start the presentation flow here');
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(''), 2200);
  }, []);

  return (
    <div className="app">
      {/* Background UI fills the window at its real size; the popup is pinned to the window corner. */}
      {bg.src && <img className="app__bg" src={bg.src} alt="" draggable={false} />}
      <div className="app__popup">
        <ProductPopup
          open={open}
          title="From prompt to PowerPoint in 30 seconds"
          description="Type a topic. A1 Slides plans, designs and exports it."
          ctaLabel="Create a presentation"
          videos={PLAYLIST}
          muted={!sound}
          onClose={onClose}
          onCtaClick={onCta}
        />
      </div>

      {/* Prototype controls: top-left, collapsible, out of the popup's way */}
      <div className="panel" data-collapsed={!panel} role="toolbar" aria-label="Prototype controls">
        <button type="button" className="panel__head" onClick={() => setPanel((v) => !v)} aria-expanded={panel}>
          <span>Prototype</span>
          <span className="panel__size">{size.w} × {size.h}</span>
        </button>
        {panel && (
          <div className="panel__body">
            <div className="panel__seg" role="group" aria-label="Background UI">
              {BACKGROUNDS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  data-on={bgId === b.id}
                  disabled={b.id === 'theirs' && !hasTheirs}
                  title={b.id === 'theirs' && !hasTheirs ? 'Add public/backgrounds/their-ui.png' : undefined}
                  onClick={() => setBgId(b.id)}
                >
                  {b.label}
                </button>
              ))}
            </div>
            <button type="button" data-on={sound} onClick={() => setSound((v) => !v)}>
              Sound: {sound ? 'on' : 'off'}
            </button>
            <button type="button" onClick={() => { setOpen(false); setTimeout(() => setOpen(true), 350); }}>
              Replay popup
            </button>
            {toast && <span className="panel__toast">{toast}</span>}
          </div>
        )}
      </div>
    </div>
  );
}
