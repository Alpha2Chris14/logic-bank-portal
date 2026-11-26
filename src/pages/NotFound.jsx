import { Link } from 'react-router-dom';
export default function NotFound() {
  return <section className="panel" style={{ textAlign: 'center' }}><h2>Page not found</h2><p className="muted">The page you are looking for does not exist.</p><Link className="btn primary" to="/">Back to services</Link></section>;
}
