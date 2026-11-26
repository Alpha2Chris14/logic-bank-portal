import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Page from '../components/Page.jsx';
import Field from '../components/Field.jsx';
import Upload from '../components/Upload.jsx';
import Modal from '../components/Modal.jsx';
import IdGuide from '../components/IdGuide.jsx';
import InlineOtp from '../components/InlineOtp.jsx';
import { useFlow } from '../context/FlowContext.jsx';
import { ID_TYPES, OUTSTANDING, validateForm, validateOutstanding } from '../utils/validators.js';
import { submitUpdate } from '../services/api.js';

const initialForm = (service) => ({
  accepted: false, billStage: 'idle', outstandingOpen: false,
  outstanding: { occupation: '', business: '', employer: '', address: '', turnover: '' },
  ...Object.fromEntries(service.fields.filter((f) => f.def).map((f) => [f.key, f.def])),
});

/** Generic, config-driven form: renders whatever `service.fields` declares. */
export default function ServiceForm({ service }) {
  const nav = useNavigate();
  const { session, setForm, resetService } = useFlow();
  const slug = service.slug;
  const form = { ...initialForm(service), ...session.forms[slug] };
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState(false);
  const [modal, setModal] = useState(null);
  const [guide, setGuide] = useState(null);
  const [busy, setBusy] = useState(false);

  const recheck = (f) => ({ ...validateForm(service, f), ...(service.extras && f.outstandingOpen ? validateOutstanding(f.outstanding) : {}) });
  const change = (patch) => { const next = { ...form, ...patch }; setForm(slug, next); if (touched) setErrors(recheck(next)); };
  const text = (k, up) => (e) => change({ [k]: up ? e.target.value.toUpperCase() : e.target.value });
  const setOut = (k) => (e) => change({ outstanding: { ...form.outstanding, [k]: e.target.value } });
  const kind = form.idType === 'passport' ? 'passport' : 'ID Document';
  const home = () => { resetService(slug); nav('/'); };

  const submit = async (e) => {
    e?.preventDefault(); setTouched(true);
    const errs = recheck(form); setErrors(errs);
    if (Object.keys(errs).length) return;
    if (service.extras) {
      if (form.billStage === 'idle') return setModal('bill');
      if (!form.outstandingOpen) return setModal('outstanding');
    }
    setBusy(true);
    try { await submitUpdate({ account: session.account, slug }); setModal('success'); } catch { setModal('failed'); } finally { setBusy(false); }
  };

  const render = (f) => {
    const err = errors[f.key];
    switch (f.type) {
      case 'nin': return <Field key={f.key} label={f.label} inputMode="numeric" maxLength={11} placeholder={f.ph} value={form.nin || ''} error={err} onChange={(e) => change({ nin: e.target.value.replace(/\D/g, '') })} />;
      case 'text': case 'email': case 'confirm': case 'phone':
        return <Field key={f.key} label={f.label} type={f.type === 'email' || f.type === 'confirm' ? 'email' : f.type === 'phone' ? 'tel' : 'text'} placeholder={f.ph} value={form[f.key] || ''} error={err} onChange={text(f.key)} />;
      case 'dob': return <Field key={f.key} label={f.label} type="date" max={new Date().toISOString().slice(0, 10)} value={form.dob || ''} error={err} onChange={text('dob')} />;
      case 'select': return <Field key={f.key} as="select" label={f.label} value={form[f.key] || ''} error={err} onChange={text(f.key)}>{!f.def && <option value="">{f.ph || `Select ${f.label.toLowerCase()}`}</option>}{f.options.map((o) => <option key={o}>{o}</option>)}</Field>;
      case 'idType': return <Field key={f.key} as="select" label={f.label} value={form.idType || ''} error={err} onChange={text('idType')}><option value="">Choose Identity Document type</option>{Object.entries(ID_TYPES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</Field>;
      case 'idNumber': return <Field key={f.key} label={f.label} placeholder={f.ph} value={form.idNumber || ''} error={err} onChange={text('idNumber', true)} />;
      case 'idUploads': return (
        <div className="two" key={f.key}>
          <Upload label="Upload your Identity Document (Front)" file={form.front} error={errors.front} onChange={(x) => change({ front: x })} onGuide={(id) => setGuide({ id })} />
          <Upload label="Back" file={form.back} error={errors.back} onChange={(x) => change({ back: x })} onGuide={(id) => setGuide({ id })} />
        </div>);
      case 'file': return <div className="two" key={f.key}><Upload label={f.label} file={form[f.key]} error={err} small onChange={(x) => change({ [f.key]: x })} /></div>;
      case 'bvn': return <Field key={f.key} label="BVN" value={session.profile?.bvn || ''} readOnly className="autofill" />;
      case 'selfie': return <div className="two" key={f.key}><Upload label={f.label} selfie file={form[f.key]} error={err} onChange={(x) => change({ [f.key]: x })} /></div>;
      case 'otp': {
        const target = service.fields.find((t) => t.key === f.target);
        return <InlineOtp key={f.key} label={f.label} targetLabel={f.targetLabel} targetValid={!!form[f.target] && /@|^(\+234|0)[789]\d{9}$/.test(form[f.target].replace(/\s/g, '')) && !errors[target.key]} verified={!!form[f.key]} onVerified={(v) => change({ [f.key]: v })} error={err} />;
      }
      default: return null;
    }
  };

  const closeBtn = <button className="btn" onClick={() => setModal(null)}>Close</button>;
  const finalStep = !service.extras || form.outstandingOpen;
  return (
    <Page title={service.title} onBack={() => nav(`/${slug}/verify`)}>
      <form onSubmit={submit} noValidate>
        <Field label="Account number" value={session.account} readOnly className="focus" />
        {service.fields.map(render)}
        {service.extras && form.billStage === 'upload' && <div className="two"><Upload label="Upload your Utility Bill" small file={form.bill} error={errors.bill} onChange={(x) => change({ bill: x })} /></div>}
        {(service.fields.some((f) => f.type === 'idUploads')) && <p className="note">Documents must be clear, legible and genuine. Upload uprightly</p>}
        {service.extras && form.outstandingOpen && (
          <>
            <h3 className="sub">Outstanding Information</h3>
            <Field as="select" label="Occupation *" value={form.outstanding.occupation} error={errors.occupation} onChange={setOut('occupation')}><option value="">Select your occupation</option>{OUTSTANDING.occupation.map((o) => <option key={o}>{o}</option>)}</Field>
            <Field as="select" label="Nature of Business *" value={form.outstanding.business} error={errors.business} onChange={setOut('business')}><option value="">Select your nature of business</option>{OUTSTANDING.business.map((o) => <option key={o}>{o}</option>)}</Field>
            <Field label="Employer Name" placeholder="Enter your employers name" value={form.outstanding.employer} onChange={setOut('employer')} />
            <Field label="Employer Address" placeholder="Enter your employers address" value={form.outstanding.address} onChange={setOut('address')} />
            <Field as="select" label="Annual Turn-Over" value={form.outstanding.turnover} onChange={setOut('turnover')}><option value="">Select your annual turn-over</option>{OUTSTANDING.turnover.map((o) => <option key={o}>{o}</option>)}</Field>
          </>
        )}
        <label className="check"><input type="checkbox" checked={!!form.accepted} onChange={(e) => change({ accepted: e.target.checked })} /><Link to={`/${slug}/terms`}>Accept Terms &amp; Conditions</Link></label>
        {errors.accepted && <span className="error" role="alert">{errors.accepted}</span>}
        <div><button className="btn primary sm" type="submit" disabled={busy}>{busy ? 'Submitting…' : finalStep ? 'Submit' : 'Update'}</button></div>
      </form>

      {guide && <IdGuide kind={kind} onCancel={() => setGuide(null)} onContinue={() => { document.getElementById(guide.id)?.click(); setGuide(null); }} />}
      {modal === 'bill' && <Modal variant="info" title="Additional document required" message="Utility bill less than six months" actions={<><button className="btn" onClick={() => { change({ billStage: 'skip' }); setModal('outstanding'); }}>Skip for now</button><button className="btn primary" onClick={() => { change({ billStage: 'upload' }); setModal(null); }}>Upload now</button></>} />}
      {modal === 'outstanding' && (
        <Modal variant={null} title="Please proceed to update information on your account" actions={<button className="btn primary wide" onClick={() => { change({ outstandingOpen: true }); setModal(null); }}>Complete now</button>}>
          <ul className="plain"><li>Occupation (<b>compulsory*</b>)</li><li>Nature of Business (<b>compulsory*</b>)</li><li>Employer Name</li><li>Employer Address</li><li>Annual Turn-Over</li></ul>
        </Modal>)}
      {modal === 'success' && <Modal variant="success" title="Submission successful" message="Your update request is in progress. It will be treated within 24 hours." actions={<>{closeBtn}<button className="btn primary" onClick={home}>Home</button></>} />}
      {modal === 'failed' && <Modal variant="fail" title="Update request failed" message="Your update request is failed. Kindly visit the nearest branch." actions={<>{closeBtn}<button className="btn primary" onClick={home}>Home</button></>} />}
    </Page>
  );
}
