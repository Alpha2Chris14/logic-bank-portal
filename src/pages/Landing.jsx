import { Link, useOutletContext } from 'react-router-dom';
import { SERVICE_LIST } from '../config/services.js';
export default function Landing() {
  const { query } = useOutletContext();
  const searching = query !== null;
  const q = (query || '').trim().toLowerCase();
  const list = SERVICE_LIST.filter((s) => !q || s.card.toLowerCase().includes(q) || s.cta.toLowerCase().includes(q));
  return (
    <section className="wide">
      <p className="lead">Kindly select an account management service</p>
      <div className="grid">
        {list.map((s) => (
          <article key={s.slug} className={`card ${searching ? 'white' : ''}`}>
            <img src={`/icons/${s.icon}.png`} alt="" className="ico" width="48" height="48" />
            <h3>{s.card}</h3>
            <ul className="ticks">{s.reqs.map((r) => <li key={r}>{r}</li>)}</ul>
            <Link className="link" to={`/${s.slug}`}>{s.cta}</Link>
          </article>
        ))}
        {!list.length && <p>No services match “{query}”.</p>}
      </div>
    </section>
  );
}
