import { useEffect, useRef } from 'react';
import './ProductPopup.css';

export interface ProductPopupProps {
  /** Whether the popup is shown. Drives the enter / exit animation. */
  open: boolean;
  title: string;
  description: string;
  ctaLabel: string;
  /** 16:9 video for the graphic slot. Falls back to the grey slot when omitted. */
  videoSrc?: string;
  posterSrc?: string;
  /** Videos start muted (browsers also require it for autoplay). */
  muted?: boolean;
  onClose: () => void;
  onCtaClick: () => void;
  /** Delay before the enter animation, in ms. */
  enterDelay?: number;
}

/**
 * Non-modal in-product popup: graphic on top (with the close button in its
 * top-right corner), then headline, subheadline and a single CTA.
 * Layout, spacing and colours come from the Figma frame "B · original (8px padding)".
 */
export function ProductPopup({
  open,
  title,
  description,
  ctaLabel,
  videoSrc,
  posterSrc,
  muted = true,
  onClose,
  onCtaClick,
  enterDelay = 0,
}: ProductPopupProps) {
  const video = useRef<HTMLVideoElement>(null);

  // Play the video only while the popup is on screen.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (open) {
      el.currentTime = 0;
      void el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [open, videoSrc]);

  // Escape closes the popup.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <aside
      className="pp"
      data-open={open}
      aria-label={title}
      aria-hidden={!open}
      style={{ transitionDelay: open ? `${enterDelay}ms` : '0ms' }}
    >
      <div className="pp__graphic">
        {videoSrc && (
          <video
            ref={video}
            key={videoSrc}
            className="pp__video"
            src={videoSrc}
            poster={posterSrc}
            muted={muted}
            loop
            playsInline
            preload="auto"
          />
        )}
        <button type="button" className="pp__close" aria-label="Close" onClick={onClose} tabIndex={open ? 0 : -1}>
          <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
            <path d="M1 1l7 7M8 1L1 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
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
  );
}
