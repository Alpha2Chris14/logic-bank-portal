import { useEffect, useRef } from 'react';
const ICON = { error: '⚠', fail: '⊗', success: '✓', info: 'ⓘ' };
export default function Modal({ variant = 'error', title, message, actions, children }) {
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); }, []);
  return (
    <div className="overlay">
      <div className="modal" role="alertdialog" aria-modal="true" aria-labelledby="m-title" tabIndex={-1} ref={ref}>
        {variant && <div className={`micon ${variant}`} aria-hidden="true">{ICON[variant]}</div>}
        <h2 id="m-title">{title}</h2>
        {message && <p>{message}</p>}
        {children}
        <div className="actions">{actions}</div>
      </div>
    </div>
  );
}
