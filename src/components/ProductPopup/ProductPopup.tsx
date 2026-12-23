import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as RPointerEvent } from 'react';
import './ProductPopup.css';

export interface ProductPopupProps {
  /** Whether the popup is shown. Drives the enter / exit animation. */
  open: boolean;
  title: string;
  description: string;
  ctaLabel: string;
  /** 16:9 videos for the graphic slot. They play back to back, then loop from the first. */
  videos?: { src: string; poster?: string }[];
  /** Videos start muted (browsers also require it for autoplay). */
  muted?: boolean;
  onClose: () => void;
  onCtaClick: () => void;
  /** 'card' = floating pop-up (default). 'sheet' = bottom sheet for mobile, swipe down to dismiss. */
  variant?: 'card' | 'sheet';
  /** Softly blurs and tints the page behind the popup; clicking it closes the popup. */
  backdrop?: boolean;
  /** Delay before the enter animation, in ms. */
  enterDelay?: number;
}

/**
 * Non-modal in-product popup: graphic on top (with the close button in its
 * top-right corner), then headline, subheadline and a single CTA.
 * Layout, spacing and colours come from the Figma frame "B · original, 6px graphic inset".
 */
export function ProductPopup({
  open,
  title,
  description,
  ctaLabel,
  videos = [],
  muted = true,
  onClose,
  onCtaClick,
  variant = 'card',
  backdrop = false,
  enterDelay = 0,
}: ProductPopupProps) {
  const [dragY, setDragY] = useState<number | null>(null);
  const startY = useRef(0);
  const onDragStart = (e: RPointerEvent) => {
    startY.current = e.clientY;
    setDragY(0);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onDragMove = (e: RPointerEvent) => {
    if (dragY === null) return;
    setDragY(Math.max(0, e.clientY - startY.current));
  };
  const onDragEnd = () => {
    if (dragY !== null && dragY > 90) onClose();
    setDragY(null);
  };
  const els = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);

  // Play the active video only while the popup is on screen; restart the playlist on open.
  useEffect(() => {
    if (!open) {
      els.current.forEach((el) => el?.pause());
      return;
    }
    setActive(0);
    els.current.forEach((el, i) => {
      if (!el) return;
      el.currentTime = 0;
      if (i === 0) void el.play().catch(() => {});
      else el.pause();
    });
  }, [open]);

  // When one video ends, start the next (the last one hands over to the first).
  const next = (i: number) => {
    const n = (i + 1) % videos.length;
    const el = els.current[n];
    if (el) {
      el.currentTime = 0;
      void el.play().catch(() => {});
    }
    setActive(n);
  };

  // Escape closes the popup.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <>
    {backdrop && <div className="pp__scrim" data-open={open} onClick={onClose} aria-hidden="true" />}
    <aside
      className={`pp pp--${variant}`}
      data-open={open}
      data-dragging={dragY !== null}
      aria-label={title}
      aria-hidden={!open}
      style={{
        transitionDelay: open ? `${enterDelay}ms` : '0ms',
        ...(dragY !== null ? { transform: `translateY(${dragY}px)` } : null),
      }}
    >
      <div className="pp__graphic">
        {variant === 'sheet' && (
          <div
            className="pp__handle"
            onPointerDown={onDragStart}
            onPointerMove={onDragMove}
            onPointerUp={onDragEnd}
            onPointerCancel={onDragEnd}
            aria-hidden="true"
          >
            <span />
          </div>
        )}
        {videos.map((v, i) => (
          <video
            key={v.src}
            ref={(el) => { els.current[i] = el; }}
            className="pp__video"
            data-active={active === i}
            src={v.src}
            poster={v.poster}
            muted={muted}
            loop={videos.length === 1}
            playsInline
            preload="auto"
            onEnded={() => videos.length > 1 && next(i)}
          />
        ))}
        <button type="button" className="pp__close" aria-label="Close" onClick={onClose} tabIndex={open ? 0 : -1}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="pp__body">
        <div className="pp__text">
          <h2 className="pp__title">{title}</h2>
          <p className="pp__description">{description}</p>
        </div>
        <button type="button" className="pp__cta" onClick={onCtaClick} tabIndex={open ? 0 : -1}>
          <span>{ctaLabel}</span>
          <span aria-hidden="true">&nbsp;→</span>
        </button>
      </div>
    </aside>
    </>
  );
}
