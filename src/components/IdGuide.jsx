import { useState } from 'react';
const TEXT = (k) => [`Place your ${k} on a flat surface and make sure that the data is visible.`, `Make sure you do not cover your ${k} data (finger, paperclip etc).`, `The ${k} needs to be clear with no reflection, make sure all the data is readable.`];
export default function IdGuide({ kind, onCancel, onContinue }) {
  const [i, setI] = useState(0);
  return (
    <div className="overlay"><div className="modal guide" role="dialog" aria-modal="true" aria-labelledby="g-t">
      <h2 id="g-t" className="left">Upload proof of {kind}</h2>
      <p className="muted left">Follow the instructions below to make sure your photo meets our requirements</p>
      <div className="dots">{[0, 1, 2].map((n) => <i key={n} className={n === i ? 'on' : ''} />)}</div>
      <div className="gwrap">
        <button className="arrow" aria-label="Previous" disabled={i === 0} onClick={() => setI(i - 1)}>‹</button>
        <div className={`illus s${i}`} aria-hidden="true"><div className="book"><div className="datapage" /></div></div>
        <button className="arrow" aria-label="Next" disabled={i === 2} onClick={() => setI(i + 1)}>›</button>
      </div>
      <p className="gtext">{TEXT(kind)[i]}</p>
      <div className="actions"><button className="btn" onClick={onCancel}>Cancel</button><button className="btn primary" onClick={onContinue}>Choose file</button></div>
    </div></div>
  );
}
