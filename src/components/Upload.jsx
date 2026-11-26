import { useId, useState } from 'react';
import { MAX_FILE_MB } from '../utils/validators.js';
// Drag-and-drop upload zone. `onGuide` lets a parent show the instruction carousel before the picker opens; `selfie` switches to camera mode.
export default function Upload({ label, file, error, onChange, small, onGuide, selfie }) {
  const id = useId();
  const [drag, setDrag] = useState(false);
  const drop = (e) => { e.preventDefault(); setDrag(false); onChange(e.dataTransfer.files[0] || null); };
  return (
    <div className="upload-wrap">
      <span className="lbl">{label}</span>
      {file ? (
        <div className={`file ${error ? 'invalid' : ''}`}>
          <span aria-hidden="true">⇪</span><span className="fname">{file.name}</span><small>({(file.size / 1048576).toFixed(2)} MB)</small>
          <button type="button" className="x" aria-label={`Remove ${label}`} onClick={() => onChange(null)}>×</button>
        </div>
      ) : (
        <label htmlFor={id} className={`drop ${drag ? 'drag' : ''} ${error ? 'invalid' : ''}`} onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={drop}
          onClick={onGuide ? (e) => { e.preventDefault(); onGuide(id); } : undefined}>
          {selfie ? (<><span aria-hidden="true" className="cloud">◉</span><span><u>Click here</u> to take a selfie</span><small>Rotate your head in a circular motion for 20 secs</small></>)
            : (<><span aria-hidden="true" className="cloud">☁</span><span><u>Choose file</u> or drag here</span>{!small && <small>Supported files: PDF and JPG, {MAX_FILE_MB}.00MB maximum size</small>}</>)}
        </label>
      )}
      <input id={id} type="file" hidden accept={selfie ? 'image/jpeg' : '.pdf,.jpg,.jpeg'} capture={selfie ? 'user' : undefined} onChange={(e) => onChange(e.target.files[0] || null)} />
      {error && <span className="error" role="alert">{error}</span>}
    </div>
  );
}
