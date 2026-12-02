import { Fragment, useState } from 'react';
import { css } from '../css.js';
import { PauseButton } from '../motion/kit.jsx';
import { usePlayer } from '../motion/hooks.js';
import PosSale from '../motion/PosSale.jsx';

const SHOTS = {
  sale: { label: 'A sale', caption: 'A sale, start to finish', note: 'Tap, total, save, print', live: true },
  billing: { en: '/img/pos-en-billing.png', kn: '/img/pos-kn-billing.png', label: 'Billing', caption: 'The counter', note: 'Where every bill starts' },
  dashboard: { en: '/img/pos-en-dashboard.png', label: 'Dashboard', caption: 'The owner view', note: 'How the day is going' },
  bills: { en: '/img/pos-en-bills.png', label: 'Bills', caption: 'Every bill', note: 'Nothing gets lost' },
  close: { en: '/img/pos-en-dayClose.png', label: 'Day close', caption: 'Closing up', note: 'The end of the day' },
};
const PILL = 'min-height:44px;padding:0 16px;border-radius:999px;font-family:inherit;font-size:14px;cursor:pointer;';
const SEG = 'min-height:36px;padding:0 14px;border:0;border-radius:999px;font-size:14px;cursor:pointer;';
const SEG_ON = SEG + 'background:var(--card);color:var(--ink);font-weight:600';
const SEG_OFF = SEG + 'background:transparent;color:var(--muted)';

export default function Nandini({ onGo }) {
  const go = (id) => (e) => {
    e.preventDefault();
    onGo(id);
  };
  const player = usePlayer();
  // The moving sale first; with reduced motion, the real billing screenshot instead.
  const [tab, setTab] = useState(() => (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'billing' : 'sale'));
  const [lang, setLang] = useState('en');
  const s = SHOTS[tab];
  const useKn = lang === 'kn' && s.kn;
  const tabs = Object.keys(SHOTS).map((k) => ({
    label: SHOTS[k].label,
    pressed: String(tab === k),
    style: PILL + (tab === k ? 'background:var(--ink);color:var(--ground);border:1px solid var(--ink);font-weight:600' : 'background:transparent;color:var(--ink);border:1px solid var(--line)'),
    pick: () => {
      setTab(k);
      if (SHOTS[k].live) setLang('en');
    },
  }));
  const shot = useKn ? s.kn : s.en;
  const alt = s.live
    ? 'Animation of a sale on the Nandini POS billing screen: items are tapped in, the total updates, the bill is saved and printed'
    : 'Nandini POS ' + s.label + ' screen' + (useKn ? ' in Kannada' : '');
  const caption = s.caption;
  const note = lang === 'kn' && !s.kn ? 'Kannada view shown on Billing' : s.note;
  const enStyle = lang === 'en' ? SEG_ON : SEG_OFF;
  const knStyle = (lang === 'kn' ? SEG_ON : SEG_OFF) + ";font-family:'Noto Sans Kannada',sans-serif";
  const enPressed = String(lang === 'en');
  const knPressed = String(lang === 'kn');
  const toEn = () => setLang('en');
  const toKn = () => { setLang('kn'); setTab('billing'); };
  return (
<div style={{ flex: '1', minHeight: '0', boxSizing: 'border-box', padding: '28px 32px 20px', display: 'grid', gridTemplateColumns: '440px minmax(0, 1fr)', gap: '40px' }}>
    <section style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: '0' }}>
      <a href="#work" onClick={go('work')} style={{ fontSize: '14px', color: 'var(--muted)', minHeight: '32px', display: 'inline-flex', alignItems: 'center' }}>← All work</a>
      <p style={{ margin: '0', fontFamily: '\'JetBrains Mono\', monospace', fontSize: '12px', letterSpacing: '0.08em', color: 'var(--river)' }}>03 · CASE STUDY · LIVE</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}><span role="img" aria-label="Nandini POS logo" style={{ flex: '0 0 56px', width: '56px', height: '56px', borderRadius: '12px', background: '#0B5EA8', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial, sans-serif', fontWeight: '700', fontSize: '32px' }}>N</span><h1 style={{ margin: '0', fontFamily: '\'Bricolage Grotesque\', sans-serif', fontWeight: '700', fontSize: '64px', lineHeight: '0.92', letterSpacing: '-0.045em' }}>Nandini POS</h1></div>
      <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.45', color: 'var(--body)' }}>A point of sale system I planned and built with Claude, and it's live at a real counter now. The logo too. I'm keeping the details close, but the screens show how it looks.</p>
      <ul style={{ listStyle: 'none', margin: '4px 0 0', padding: '0', display: 'flex', flexDirection: 'column', borderTop: '1px solid var(--ink)' }}>
        <li style={{ display: 'flex', gap: '14px', padding: '8px 0', borderBottom: '1px solid var(--line)', fontSize: '15px', lineHeight: '1.4' }}><span style={{ fontFamily: '\'JetBrains Mono\', monospace', fontSize: '12px', color: 'var(--accent)', width: '92px', flex: '0 0 92px', paddingTop: '2px' }}>WHY</span><span>Nothing off the shelf fit the way the counter actually works, so I made something that does.</span></li>
        <li style={{ display: 'flex', gap: '14px', padding: '8px 0', borderBottom: '1px solid var(--line)', fontSize: '15px', lineHeight: '1.4' }}><span style={{ fontFamily: '\'JetBrains Mono\', monospace', fontSize: '12px', color: 'var(--accent)', width: '92px', flex: '0 0 92px', paddingTop: '2px' }}>HOW</span><span>Planned by me, built with Claude, and tested before every change goes out.</span></li>
        <li style={{ display: 'flex', gap: '14px', padding: '8px 0', borderBottom: '1px solid var(--line)', fontSize: '15px', lineHeight: '1.4' }}><span style={{ fontFamily: '\'JetBrains Mono\', monospace', fontSize: '12px', color: 'var(--accent)', width: '92px', flex: '0 0 92px', paddingTop: '2px' }}>NOW</span><span>Live and used every day by real people. Still getting better.</span></li>
      </ul>
      <div style={{ marginTop: 'auto', display: 'flex', gap: '28px', alignItems: 'flex-end' }}>
        <div><div style={{ fontFamily: '\'Bricolage Grotesque\', sans-serif', fontWeight: '600', fontSize: '40px', letterSpacing: '-0.03em', lineHeight: '1' }}>Daily</div><div style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '4px' }}>in use</div></div>
        <div><div style={{ fontFamily: '\'Bricolage Grotesque\', sans-serif', fontWeight: '600', fontSize: '40px', letterSpacing: '-0.03em', lineHeight: '1' }}>EN · ಕನ್ನಡ</div><div style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '4px' }}>on screen</div></div>
        <div><div style={{ fontFamily: '\'Bricolage Grotesque\', sans-serif', fontWeight: '600', fontSize: '40px', letterSpacing: '-0.03em', lineHeight: '1' }}>Live</div><div style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '4px' }}>at the counter</div></div>
      </div>
    </section>

    <section aria-label="Screens" style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: '0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
        <div role="group" aria-label="Screen" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {tabs.map((t, i) => (<Fragment key={i}>
            <button type="button" onClick={t.pick} aria-pressed={t.pressed} style={css(`${t.style}`)}>{t.label}</button>
          </Fragment>))}
        </div>
        <div role="group" aria-label="Language" style={{ display: 'flex', padding: '4px', background: 'var(--sand)', borderRadius: '999px' }}>
          <button type="button" onClick={toEn} aria-pressed={enPressed} style={css(`${enStyle}`)}>EN</button>
          <button type="button" onClick={toKn} aria-pressed={knPressed} style={css(`${knStyle}`)}>ಕನ್ನಡ</button>
        </div>
      </div>
      <figure style={{ flex: '1', minHeight: '0', margin: '0', background: 'var(--river-fill)', borderRadius: '28px', padding: '28px 28px 0', display: 'flex', flexDirection: 'column', gap: '16px', overflow: 'hidden', boxSizing: 'border-box' }}>
        <figcaption style={{ display: 'flex', justifyContent: 'space-between', color: '#F4F3EF', fontSize: '15px', gap: '16px' }}><span style={{ fontWeight: '600' }}>{caption}</span><span className="nandini-note" style={{ color: '#B9D3D1' }}>{note}{s.live && <PauseButton player={player} label="sale" inline />}</span></figcaption>
        <div style={{ flex: '1', minHeight: '0', overflow: 'hidden', borderRadius: '14px 14px 0 0', background: 'var(--card)' }}>
          {s.live ? (
            <div ref={player.ref} role="img" aria-label={alt}>
              <PosSale player={player} />
            </div>
          ) : (
            <img src={shot} alt={alt} width="1920" height="1080" loading="lazy" decoding="async" style={{ width: '100%', height: 'auto', display: 'block' }} />
          )}
        </div>
      </figure>
      <p style={{ margin: '0', fontFamily: '\'JetBrains Mono\', monospace', fontSize: '12px', color: 'var(--muted)' }}>Planned by me · built with Claude</p>
    </section>
  </div>
  );
}
