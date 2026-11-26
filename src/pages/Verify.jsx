import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Page from '../components/Page.jsx';
import Field from '../components/Field.jsx';
import OtpInput from '../components/OtpInput.jsx';
import Modal from '../components/Modal.jsx';
import { useFlow } from '../context/FlowContext.jsx';
import { isAccount } from '../utils/validators.js';
import { sendOtp, verifyOtp } from '../services/api.js';

export default function Verify({ service }) {
  const nav = useNavigate(); const { session, setAccount, markVerified } = useFlow();
  const account = session.account;
  const [sent, setSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [err, setErr] = useState('');
  const [accErr, setAccErr] = useState('');
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [modal, setModal] = useState(null);
  const [timer, setTimer] = useState(0);
  useEffect(() => { if (!timer) return; const t = setTimeout(() => setTimer((s) => s - 1), 1000); return () => clearTimeout(t); }, [timer]);

  const request = async (num = account) => {
    setBusy(true);
    try { await sendOtp({ account: num }); setSent(true); setOtp(''); setErr(''); setTimer(59); }
    catch (e) { setSent(false); setModal(e.code === 'BVN_LINKAGE' ? 'bvn' : 'network'); }
    finally { setBusy(false); }
  };
  const onAccount = (e) => {
    const v = e.target.value.replace(/\D/g, '').slice(0, 10);
    setAccount(v); setSent(false); setOtp(''); setErr('');
    if (v.length === 10) { setAccErr(''); request(v); } else setAccErr(v ? 'Enter a valid 10-digit account number' : '');
  };
  const onOtp = async (v) => {
    setOtp(v); setErr('');
    if (v.length < 6) return;
    setBusy(true);
    try { const profile = await verifyOtp({ otp: v }); setOk(true); setTimeout(() => { markVerified(service.slug, profile); nav(`/${service.slug}/form`); }, 800); }
    catch { setErr('The OTP Code inputed is wrong or invalid.'); setModal('otp'); }
    finally { setBusy(false); }
  };
  const cancel = () => { setModal(null); setSent(false); setOtp(''); setErr(''); setAccount(''); };
  const close = <button className="btn" onClick={() => setModal(null)}>Close</button>;
  const modals = {
    bvn: { title: 'BVN Linkage Failed', message: 'Kindly visit the nearest branch to link your BVN to your account.', actions: <>{close}<button className="btn primary" onClick={() => { setModal(null); request(); }}>Retry Request</button></> },
    otp: { title: 'OTP Validation Failed', message: 'Your phone number validation failed.', actions: <>{close}<button className="btn primary" onClick={cancel}>Cancel request</button></> },
    network: { title: 'Something went wrong', message: 'We could not complete your request. Please try again.', actions: close },
  };
  return (
    <Page title={service.title} onBack={() => nav(`/${service.slug}/consent`)}>
      <Field label="Account number" inputMode="numeric" placeholder="Enter your 10-digits account number" value={account} onChange={onAccount} error={accErr} disabled={ok} />
      <div className="field">
        <span className="lbl">Phone number verification</span>
        <div className="otprow">
          <OtpInput value={otp} onChange={onOtp} invalid={!!err} disabled={!sent || ok || busy} />
          {ok && <span className="tick" aria-label="Verified">✓</span>}
          {!ok && <span className="muted">Didn’t receive OTP? {timer ? <a className="lnk">Resend in 0:{String(timer).padStart(2, '0')} secs</a> : <button className="link sm" disabled={!isAccount(account) || busy} onClick={() => request()}>Resend OTP</button>}</span>}
        </div>
        {err && <span className="error" role="alert">⬤ {err} <button className="link sm" onClick={cancel}>Cancel Request</button></span>}
        {sent && <p className="hint">Kindly input the 6-digit OTP sent to your registered phone number +23480******78 and email address ade****yu@gmail.com <em>(demo OTP: 123456)</em></p>}
      </div>
      {modal && <Modal {...modals[modal]} />}
    </Page>
  );
}
