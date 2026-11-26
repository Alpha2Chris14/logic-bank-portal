import { useRef } from 'react';
export default function OtpInput({ value, onChange, length = 6, invalid, disabled }) {
  const refs = useRef([]);
  const digits = value.padEnd(length, ' ').split('');
  const set = (i, d) => { const a = [...digits]; a[i] = d || ' '; onChange(a.join('').replace(/\s+$/, '')); };
  const onInput = (i, e) => { const d = e.target.value.replace(/\D/g, '').slice(-1); set(i, d); if (d && i < length - 1) refs.current[i + 1].focus(); };
  const onKey = (i, e) => { if (e.key === 'Backspace' && !digits[i].trim() && i > 0) refs.current[i - 1].focus(); };
  const onPaste = (e) => { const t = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length); if (t) { e.preventDefault(); onChange(t); } };
  return (
    <div className="otp" onPaste={onPaste}>
      {digits.map((d, i) => (
        <input key={i} ref={(el) => (refs.current[i] = el)} value={d.trim()} inputMode="numeric" autoComplete="one-time-code" disabled={disabled}
          maxLength={1} aria-label={`OTP digit ${i + 1}`} className={invalid ? 'invalid' : ''} onChange={(e) => onInput(i, e)} onKeyDown={(e) => onKey(i, e)} />
      ))}
    </div>
  );
}
