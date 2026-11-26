import { useNavigate } from 'react-router-dom';
export default function Page({ title, onBack, children }) {
  const nav = useNavigate();
  return (
    <section className="panel">
      <div className="ptitle"><button className="back" onClick={onBack || (() => nav(-1))} aria-label="Go back">←</button><h2>{title}</h2></div>
      <div className="rule" />
      {children}
    </section>
  );
}
