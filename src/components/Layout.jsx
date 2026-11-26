import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
const COLS = {
  BANKING: ['Corporate Information', 'Personal Banking', 'Business Banking', 'Private Banking', 'Loan Calculator', 'Vendor Portal', 'Download Forms', 'USSD', 'Update BVN/NIN'],
  SECURITY: ['BVN', 'Anti-Fraud', 'Security Tips', 'Secure Code'],
  'CONTACT US': ['Feedback and Complaints', 'Whistleblowing', 'Find a Branch', 'Contact Form', 'Find an Agent', 'Agent Network'],
  LEGAL: ['Sitemap', 'Terms of Use', 'Privacy Policy', 'Cookies Policy', 'Communications Policy', 'Information and Cybersecurity Policy', 'Delete FirstMobile Profile'],
};
const SOCIAL = [
  ['Facebook', <path key="f" d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V13h2.8v8z" />],
  ['X', <path key="x" d="M17.8 4h2.8l-6.1 7 7.2 9.5h-5.6l-4.4-5.8-5 5.8H3.9l6.5-7.5L3.5 4h5.8l4 5.3zm-1 14.8h1.6L8.1 5.6H6.4z" />],
  ['Instagram', <g key="i" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r=".6" fill="currentColor" /></g>],
  ['YouTube', <path key="y" d="M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" />],
  ['LinkedIn', <path key="l" d="M6.9 8.8H3.6V20h3.3zM5.3 3.5a1.9 1.9 0 100 3.8 1.9 1.9 0 000-3.8zM20.4 20v-6.1c0-3-1.6-4.4-3.8-4.4-1.8 0-2.6 1-3 1.7V8.8h-3.3V20h3.3v-6.2c0-.3 0-.7.1-.9.3-.7 1-1.4 2-1.4 1.4 0 1.9 1 1.9 2.5V20z" />],
];
export default function Layout() {
  const [search, setSearch] = useState(null); // null = closed
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const tinted = onHome && search !== null;
  return (
    <div className={tinted ? 'shell tinted' : 'shell'} id="top">
      <header className="topbar">
        <Link to="/"><img src="/logo.png" alt="FirstBank – Since 1894" className="logo" /></Link>
        <nav>
          {onHome && search !== null && <input className="search" autoFocus aria-label="Search services" value={search} onChange={(e) => setSearch(e.target.value)} />}
          <a href="#open" className="open">Open a FirstBank account</a>
          {onHome && <button className="icon-btn" aria-label="Search" onClick={() => setSearch(search === null ? '' : null)}>⌕</button>}
          <button className="help">☊ Help</button>
        </nav>
      </header>
      <div className="band"><div className="bandin">Account Management Portal</div></div>
      <main><Outlet context={{ query: onHome ? search : null }} /></main>
      <footer>
        <div className="share">SHARE</div>
        <div className="fin">
          <div className="frow"><img src="/elephant.png" alt="" className="flogo" /><select aria-label="Language"><option>English</option></select>
            <div className="social">{SOCIAL.map(([name, shape]) => <a key={name} href="#social" aria-label={name}><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">{shape}</svg></a>)}</div></div>
          <hr className="gold" />
          <div className="cols">{Object.entries(COLS).map(([h, l]) => <div key={h}><h4>{h}</h4>{l.map((x) => <a key={x} href="#x">{x}</a>)}</div>)}</div>
          <hr />
          <div className="copy"><span>© 2024 First Bank of Nigeria Ltd. An FBNHoldings Company. Licensed by the Central Bank of Nigeria</span><a href="#top">Back to Top</a></div>
        </div>
        <div className="fibani"><img src="/fibani.png" alt="" /><span><b>Fibani</b><small>Your virtual assistant</small></span></div>
      </footer>
    </div>
  );
}
