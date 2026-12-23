import type { ReactNode } from 'react';
import './TheirUI.css';

const Ic = ({ d, size = 20, sw = 1.6 }: { d: string; size?: number; sw?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const NAV = [
  { label: 'Home', d: 'M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z', color: '#3a3a46' },
  { label: 'Slides', d: 'M3 4h18v12H3zM12 16v4M8 20h8', color: '#f26a2e' },
  { label: 'Docs', d: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7', color: '#4f46e5', active: true },
  { label: 'Sheets', d: 'M4 4h16v16H4zM4 10h16M4 15h16M10 4v16', color: '#1f9d63' },
  { label: 'PDF', d: 'M6 3h9l4 4v14H6zM14 3v5h5M12 18v-6M9.5 15.5L12 18l2.5-2.5', color: '#e5533d' },
  { label: 'AI', d: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z', color: '#3a3a46' },
];

const TOOLS: ReactNode[] = [
  <Ic key="u" d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3" size={18} />,
  <Ic key="r" d="M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3" size={18} />,
  <Ic key="p" d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z" size={18} />,
];
const TOOLS2: ReactNode[] = [
  <Ic key="l" d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" size={18} />,
  <Ic key="i" d="M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 9.5h.01" size={18} />,
  <Ic key="t" d="M4 5h16v14H4zM4 10h16M4 15h16M10 5v14M15 5v14" size={18} />,
  <Ic key="a" d="M4 6h16M4 10h10M4 14h16M4 18h10" size={18} />,
  <Ic key="b" d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" size={18} sw={2.2} />,
  <Ic key="n" d="M10 6h10M10 12h10M10 18h10M4 5h1.5v4M4 15h2.5l-2.5 3h2.5" size={18} />,
];

/** Responsive build of their document-editor UI (from their screenshot), used as a background to test the popup. */
export function TheirUI() {
  return (
    <div className="tu" aria-hidden="true">
      <div className="tu__bar">
        <span className="tu__dots"><i /><i /><i /></span>
        <span className="tu__url">a1office.co/ai-tools/ai-document-writer</span>
      </div>

      <div className="tu__body">
        <nav className="tu__rail">
          <span className="tu__plus"><Ic d="M12 5v14M5 12h14" size={22} sw={2} /></span>
          <span className="tu__search"><Ic d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5" size={19} /></span>
          {NAV.map((n) => (
            <span key={n.label} className="tu__nav" data-active={n.active}>
              <span style={{ color: n.color }}><Ic d={n.d} size={22} /></span>
              <small>{n.label}</small>
            </span>
          ))}
        </nav>

        <main className="tu__main">
          <div className="tu__crumbs">
            <Ic d="M3 11l9-8 9 8v10H3z" size={15} /> Home <i>/</i> AI tools <i>/</i> <b>AI Docs</b>
          </div>

          <section className="tu__card">
            <div className="tu__top">
              <div className="tu__title">
                <Ic d="M3 11l9-8 9 8v10H3z" size={18} /> <i>/</i>
                <span className="tu__docicon"><Ic d="M6 3h9l4 4v14H6zM14 3v5h5" size={18} /></span> Docs <i>/</i> All PDF Reader
              </div>
              <div className="tu__actions">
                <span className="tu__btn"><Ic d="M6 3h9l4 4v14H6zM14 3v5h5M12 11v6M9 14h6" size={16} /> New</span>
                <span className="tu__btn"><span style={{ color: '#4f46e5', display: 'inline-flex' }}><Ic d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" size={16} /></span> Ask AI</span>
                <span className="tu__invite"><Ic d="M15 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M8.5 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M22 11h-6" size={20} /></span>
                <span className="tu__btn tu__btn--primary"><Ic d="M12 4v11M7 11l5 5 5-5M5 20h14" size={16} /> Download <Ic d="M6 9l6 6 6-6" size={14} /></span>
              </div>
            </div>
            <div className="tu__menu"><span>File</span><span>Edit</span><span>View</span><span>Insert</span><span>Format</span><span>Tools</span><span>Help</span></div>
            <div className="tu__tools">
              {TOOLS.map((t, i) => <span key={i}>{t}</span>)}
              <span className="tu__txt">Normal text ▾</span>
              <span className="tu__txt">Arial ▾</span>
              <b>B</b><em>I</em><u>U</u>
              {TOOLS2.map((t, i) => <span key={i}>{t}</span>)}
            </div>
          </section>

          <article className="tu__page">
            <h1>Paragraph Formatting</h1>
            <p>Use this page to practice layout-level editing controls: alignment and paragraph indent.</p>
            <h2>Alignment</h2>
            <p><em>Left aligned text keeps instructions easy to scan.</em></p>
            <p><em>Centered text works well for short labels or section breaks.</em></p>
            <p><em>Right aligned text can hold dates or status notes.</em></p>
            <h2>Paragraph Indent</h2>
            <p><em>This paragraph uses left and right paragraph indents. Edit the indent values to test how the text block moves within the page.</em></p>
            <h2>Quick Practice</h2>
            <p>• Change the alignment of one paragraph to left, center, right, and justified.</p>
            <p>• Increase the left indent of the second paragraph and compare the result.</p>
            <h2>Line Spacing</h2>
            <p>Try 1.0, 1.15 and 1.5 line spacing to see how density changes readability across the page.</p>
          </article>
        </main>
      </div>

      {/* mobile: the left rail becomes a bottom tab bar */}
      <nav className="tu__tabs">
        {NAV.map((n) => (
          <span key={n.label} className="tu__tab" data-active={n.active}>
            <span style={{ color: n.color }}><Ic d={n.d} size={22} /></span>
            <small>{n.label}</small>
          </span>
        ))}
      </nav>
    </div>
  );
}
