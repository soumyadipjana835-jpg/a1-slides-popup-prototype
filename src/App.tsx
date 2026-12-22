import { useCallback, useEffect, useRef, useState } from 'react';
import { ProductPopup } from './components/ProductPopup/ProductPopup';
import bg from './assets/bg-editor.png';
import './App.css';

// Played back to back, then looped.
const PLAYLIST = [
  { src: '/media/demo-10s.mp4', poster: '/media/demo-10s-poster.jpg' },
  { src: '/media/promo-30s.mp4', poster: '/media/promo-30s-poster.jpg' },
];

export function App() {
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
      <img className="app__bg" src={bg} alt="" draggable={false} />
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
