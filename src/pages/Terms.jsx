import { useNavigate } from 'react-router-dom';
import { useFlow } from '../context/FlowContext.jsx';
const defaults = { accepted: false };
export default function Terms({ service }) {
  const nav = useNavigate(); const { session, setForm } = useFlow();
  const back = `/${service.slug}/form`;
  const decide = (accepted) => { setForm(service.slug, { ...defaults, ...session.forms[service.slug], accepted }); nav(back); };
  return (
    <section className="doc">
      <button className="back" onClick={() => nav(back)} aria-label="Go back">←</button>
      <h2 className="dtitle big">Account Maintenance Terms and Conditions</h2>
      <p>I, [Your Full Name or Legal Entity Name], hereby provide my consent to [Bank’s Name] to open the following account(s) on my behalf:</p>
      <ol><li>Account Type: [e.g., Savings Account/Checking Account]</li><li>Account Currency: [e.g., USD, EUR]</li><li>Additional Account (if applicable): [Specify if opening multiple accounts]</li></ol>
      <p>I understand and agree to abide by the terms and conditions set forth by [Bank’s Name], and I acknowledge receipt of the bank’s account agreement and related documents. I confirm that all information provided for the account opening process is true, accurate, and complete to the best of my knowledge.</p>
      <p>I authorize the bank to conduct any necessary background checks and verifications to assess my eligibility for opening and maintaining the specified account(s). This includes, but is not limited to, obtaining credit reports, verifying employment details, and contacting references.</p>
      <p>I am aware that the account(s) may be subject to applicable fees, charges, and terms as outlined by the bank, and I accept responsibility for any such fees incurred in connection with the account(s).</p>
      <p>I understand that the bank may provide electronic statements, notices, and other communications related to my account(s), and I consent to receive such communications electronically.</p>
      <p>I acknowledge that the account(s) may be governed by the laws and regulations of the jurisdiction in which the bank operates, and I agree to comply with all applicable laws and regulations.</p>
      <p>I understand that the bank may update its terms and conditions from time to time, and I agree to be bound by the revised terms upon notification by the bank.</p>
      <p>I further authorize the bank to disclose information related to my account(s) to its affiliates, agents, and regulatory authorities, as required by law or for the purpose of providing banking services.</p>
      <p>By signing below, I acknowledge that I have read and understood the contents of this Account Opening Consent Form, and I willingly provide my consent to open the specified account(s) with [Bank’s Name].</p>
      <div className="actions left"><button className="btn" onClick={() => decide(false)}>Reject</button><button className="btn primary" onClick={() => decide(true)}>Agree</button></div>
    </section>
  );
}
