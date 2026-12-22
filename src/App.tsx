import { useCallback, useEffect, useRef, useState } from 'react';
import { ProductPopup } from './components/ProductPopup/ProductPopup';
import bg from './assets/bg-editor.png';

const STAGE = { w: 1440, h: 900 }; // the Figma frame the popup was designed in

const VIDEOS = {
  demo: { label: 'Demo · 10s', src: '/media/demo-10s.mp4', poster: '/media/demo-10s-poster.jpg' },
  promo: { label: 'Promo · 30s', src: '/media/promo-30s.mp4', poster: '/media/promo-30s-poster.jpg' },
} as const;
type VideoKey = keyof typeof VIDEOS;

export function App() {
  const [open, setOpen] = useState(false);
  const [video, setVideo] = useState<VideoKey>('promo');
  const [scale, setScale] = useState(1);
  const [toast, setToast] = useState('');
  const [sound, setSound] = useState(false); // videos start muted
  const timer = useRef<number | undefined>(undefined);

  // The background UI is a 1440×900 design frame; scale it to fit the window.
  useEffect(() => {
    const fit = () => setScale(Math.min(innerWidth / STAGE.w, (innerHeight - 56) / STAGE.h));
    fit();
    addEventListener('resize', fit);
    return () => removeEventListener('resize', fit);
  }, []);

  // Show the popup shortly after load.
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
      <div className="stage-wrap" style={{ width: STAGE.w * scale, height: STAGE.h * scale }}>
        <div className="stage" style={{ width: STAGE.w, height: STAGE.h, transform: `scale(${scale})` }}>
          <img className="stage__bg" src={bg} alt="" width={STAGE.w} height={STAGE.h} draggable={false} />
          <div className="stage__popup">
            <ProductPopup
              open={open}
              title="From prompt to PowerPoint in 30 seconds"
              description="Type a topic. A1 Slides plans, designs and exports it."
              ctaLabel="Create a presentation"
              videoSrc={VIDEOS[video].src}
              posterSrc={VIDEOS[video].poster}
              muted={!sound}
              onClose={onClose}
              onCtaClick={onCta}
            />
          </div>
        </div>
      </div>

      <div className="bar" role="toolbar" aria-label="Prototype controls">
        <span className="bar__label">Prototype</span>
        <div className="bar__seg">
          {(Object.keys(VIDEOS) as VideoKey[]).map((k) => (
            <button key={k} type="button" data-on={video === k} onClick={() => setVideo(k)}>
              {VIDEOS[k].label}
            </button>
          ))}
        </div>
        <button type="button" className="bar__seg bar__sound" data-on={sound} onClick={() => setSound((v) => !v)}>
          Sound: {sound ? 'on' : 'off'}
        </button>
        <button type="button" className="bar__replay" onClick={() => { setOpen(false); setTimeout(() => setOpen(true), 350); }}>
          Replay popup
        </button>
        {toast && <span className="bar__toast">{toast}</span>}
      </div>
    </div>
  );
}
