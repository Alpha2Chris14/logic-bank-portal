// Mock API layer – swap for real fetch() calls; the UI depends only on these promise contracts.
// Demo rules: account ending 0000 -> BVN linkage failure | OTP 123456 valid | account ending 9999 -> submission failure.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const fail = (code) => Object.assign(new Error(code), { code });

export async function sendOtp({ account = '' }) { await wait(800); if (account.endsWith('0000')) throw fail('BVN_LINKAGE'); }
export async function verifyOtp({ otp }) {
  await wait(600);
  if (otp !== '123456') throw fail('OTP_INVALID');
  return { name: 'ADEYEMI JOHN', bvn: '33783393030' };
}
export async function submitUpdate({ account }) { await wait(1200); if (account.endsWith('9999')) throw fail('SUBMIT_FAILED'); return { ok: true }; }
