import { useCallback, useEffect, useRef, useState } from 'react';
import { ProductPopup } from './components/ProductPopup/ProductPopup';
import { TheirUI } from './components/TheirUI/TheirUI';
import './App.css';

// Played back to back, then looped.
const PLAYLIST = [
  { src: '/media/demo-10s.mp4', poster: '/media/demo-10s-poster.jpg' },
  { src: '/media/promo-30s.mp4', poster: '/media/promo-30s-poster.jpg' },
];

// Background UIs to test the popup on.
const BACKGROUNDS = [
  { id: 'mine', label: 'My UI' },
  { id: 'theirs', label: 'Their UI' },
  { id: 'none', label: 'Off' },
] as const;

export function App() {
  const [bgId, setBgId] = useState<(typeof BACKGROUNDS)[number]['id']>('theirs');
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(false); // videos start muted
  const [toast, setToast] = useState('');
  const [panel, setPanel] = useState(innerWidth > 760); // collapsed by default on phones
  const [mobileStyle, setMobileStyle] = useState<'card' | 'sheet'>('card');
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

  const isMobile = size.w <= 760;
  const replayTimer = useRef<number | undefined>(undefined);
  const replay = () => {
    clearTimeout(replayTimer.current);
    setOpen(false);
    replayTimer.current = window.setTimeout(() => setOpen(true), 300);
  };
  // Tapping the style that is already active does nothing; switching always shows the popup in the new style.
  const pickStyle = (v: 'card' | 'sheet') => {
    if (v === mobileStyle) return;
    setMobileStyle(v);
    replay();
  };

  const onClose = useCallback(() => setOpen(false), []);
  const onCta = useCallback(() => {
    setToast('CTA clicked → start the presentation flow here');
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(''), 2200);
  }, []);

  return (
    <div className="app">
      {/* Background UI fills the window at its real size; the popup is pinned to the window corner. */}
      {bgId === 'mine' && <img className="app__bg" src="/backgrounds/my-ui.png" width={1440} height={900} alt="" draggable={false} />}
      {bgId === 'theirs' && <TheirUI />}
      <div className="app__popup" data-mode={isMobile ? mobileStyle : 'desktop'} data-bg={bgId}>
        <ProductPopup
          open={open}
          title="From prompt to PowerPoint in 30 seconds"
          description="Type a topic. A1 Slides plans, designs and exports it."
          ctaLabel="Create a presentation"
          videos={PLAYLIST}
          muted={!sound}
          variant={isMobile && mobileStyle === 'sheet' ? 'sheet' : 'card'}
          backdrop={isMobile}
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
                  onClick={() => setBgId(b.id)}
                >
                  {b.label}
                </button>
              ))}
            </div>
            <div className="panel__group" data-dim={!isMobile}>
              <span>Mobile style{!isMobile ? ' · ≤ 760px' : ''}</span>
              <div className="panel__seg" role="group" aria-label="Mobile style">
                <button type="button" data-on={mobileStyle === 'card'} onClick={() => pickStyle('card')}>Pop-up</button>
                <button type="button" data-on={mobileStyle === 'sheet'} onClick={() => pickStyle('sheet')}>Bottom sheet</button>
              </div>
            </div>
            <button type="button" data-on={sound} onClick={() => setSound((v) => !v)}>
              Sound: {sound ? 'on' : 'off'}
            </button>
            <button type="button" onClick={replay}>
              Replay popup
            </button>
            {toast && <span className="panel__toast">{toast}</span>}
          </div>
        )}
      </div>
    </div>
  );
}
