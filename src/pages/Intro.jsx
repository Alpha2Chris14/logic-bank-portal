import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Page from '../components/Page.jsx';
// "Requirements" screen. Some services first ask a Yes/No question that changes the list.
export default function Intro({ service }) {
  const nav = useNavigate();
  const { radio, yes, no, list } = service.intro;
  const [ans, setAns] = useState(radio ? 'yes' : null);
  const items = radio ? (ans === 'yes' ? yes : no) : list;
  return (
    <Page title={service.title} onBack={() => nav('/')}>
      {radio && (
        <fieldset className="radio"><legend>{radio}</legend>
          <div className="radio-options">
            {['yes', 'no'].map((v) => <label key={v}><input type="radio" name="q" checked={ans === v} onChange={() => setAns(v)} /> {v === 'yes' ? 'Yes' : 'No'}</label>)}
          </div>
        </fieldset>
      )}
      <div className="notice"><h3>Requirements</h3>
        <ul className="ticks">{items.map((r) => <li key={r}>{r}</li>)}</ul>
        <button className="link" onClick={() => nav(`/${service.slug}/consent`)}>Proceed</button>
      </div>
    </Page>
  );
}
