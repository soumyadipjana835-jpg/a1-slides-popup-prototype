# A1 Slides · product popup prototype

Non-modal in-product popup: a video in the graphic slot (close button in its top-right corner), then headline, subheadline and one CTA. Built from the Figma frame **"B · original, 6px graphic inset"** on the Paywall V2 page.

## Stack
React 18 + TypeScript + Vite. Plain CSS with the design tokens as CSS variables (no UI library, no Tailwind), so the component ports to any React app, or to another framework, by copying one folder:

```
src/components/ProductPopup/ProductPopup.tsx
src/components/ProductPopup/ProductPopup.css
```

## Run
```bash
npm install
npm run dev      # http://localhost:5177
npm run build
```

## Component
```tsx
<ProductPopup
  open={open}
  title="From prompt to PowerPoint in 30 seconds"
  description="Type a topic. A1 Slides plans, designs and exports it."
  ctaLabel="Create a presentation"
  videos={[{ src: "/media/demo-10s.mp4" }, { src: "/media/promo-30s.mp4" }]} // play back to back, then loop
  muted            // default: videos start muted (browsers need it for autoplay)
  variant="card"    // "card" (floating pop-up) or "sheet" (mobile bottom sheet, swipe down to close)
  backdrop         // optional: light blur + dim behind the popup (used on mobile)
  onClose={() => setOpen(false)}
  onCtaClick={() => startFlow()}
/>
```
- Enter / exit animation is driven by `open` (CSS transitions; reduced-motion respected).
- The video plays only while the popup is open; Escape closes it.
- Hover = same colour, slightly darker. No colour change or extra shadow on hover.
- Mobile (≤ 760px): the prototype centres the card, or shows the bottom sheet, over a light backdrop (2px blur, 30% dim). The sheet keeps the card's inset system: 6px around the graphic, 21px text inset.
- Position it where you need it. In the prototype it sits bottom-right, 28px from the edges (see `.stage__popup` in `src/App.css`).

## Prototype page
`src/App.tsx` shows the popup over a background UI and fills the window at its real size, so resizing shows desktop and mobile behaviour. The dark panel (bottom-left on desktop, top-left on phones) has:
- **Background:** My UI (Figma export, `public/backgrounds/my-ui.png`), Their UI (a responsive rebuild in `src/components/TheirUI/`, with a bottom tab bar on mobile), or Off.
- **Mobile style** (≤ 760px): Pop-up or Bottom sheet.
- **Sound** (off by default) and **Replay popup**.

## Assets
`public/media/` holds the two videos at their original quality (2560×1440, H.264) plus poster frames.

## Design tokens
Width 340 · padding 6 · radius 20 · graphic radius 14 · graphic 16:9 slot, 6px inset · close button 28px · CTA 49px, indigo gradient `#6f68f2 → #4f46e5 → #4038c9` · font Figtree (700 headline 22/26, 400 body 14.5/21).
