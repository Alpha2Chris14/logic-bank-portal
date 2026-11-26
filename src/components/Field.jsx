import { useId } from 'react';
export default function Field({ label, error, as: Tag = 'input', children, ...props }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag id={id} aria-invalid={!!error} aria-describedby={error ? id + 'e' : undefined} className={error ? 'invalid' : ''} {...props}>{children}</Tag>
      {error && <span id={id + 'e'} className="error" role="alert">{error}</span>}
    </div>
  );
}
