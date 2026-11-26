import { useEffect, useState } from 'react';
import OtpInput from './OtpInput.jsx';
import { sendOtp, verifyOtp } from '../services/api.js';
// OTP verification embedded in a form (new phone / new email). Calls onVerified once the code is accepted.
export default function InlineOtp({ label, targetLabel, targetValid, verified, onVerified, error }) {
  const [sent, setSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [err, setErr] = useState('');
  const [timer, setTimer] = useState(0);
  useEffect(() => { if (!timer) return; const t = setTimeout(() => setTimer((s) => s - 1), 1000); return () => clearTimeout(t); }, [timer]);
  const send = async () => { setErr(''); setOtp(''); await sendOtp({}); setSent(true); setTimer(59); };
  const check = async (v) => {
    setOtp(v); setErr('');
    if (v.length < 6) return;
    try { await verifyOtp({ otp: v }); onVerified(true); } catch { setErr('The OTP Code inputed is wrong or invalid.'); }
  };
  if (verified) return <div className="field"><span className="lbl">{label}</span><div className="verified">Verified <span>✓</span></div></div>;
  return (
    <div className="field">
      <span className="lbl">{label}</span>
      {!sent ? <div><button type="button" className="btn sm" disabled={!targetValid} onClick={send}>Send OTP</button>{!targetValid && <small className="muted"> Enter a valid {targetLabel} first</small>}</div> : (
        <>
          <div className="otprow"><OtpInput value={otp} onChange={check} invalid={!!err} />
            <span className="muted">Didn’t receive OTP? {timer ? <a className="lnk">Resend in 0:{String(timer).padStart(2, '0')} secs</a> : <button type="button" className="link sm" onClick={send}>Resend OTP</button>}</span></div>
          {err && <span className="error" role="alert">⬤ {err}</span>}
          <p className="hint">Kindly input the 6-digit OTP sent to your {targetLabel} <em>(demo OTP: 123456)</em></p>
        </>
      )}
      {error && !sent && <span className="error" role="alert">{error}</span>}
    </div>
  );
}
