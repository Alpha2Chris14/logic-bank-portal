import { createContext, useCallback, useContext, useMemo, useState } from 'react';
const Ctx = createContext(null);
export const useFlow = () => useContext(Ctx);
const INITIAL = { account: '', profile: null, consent: {}, verified: {}, forms: {} };

/** Single source of truth for the multi-step journeys. Form data is kept per service so Back/Terms round-trips don't lose input. */
export function FlowProvider({ children }) {
  const [session, setSession] = useState(INITIAL);
  const api = useMemo(() => ({
    session,
    setAccount: (account) => setSession((s) => ({ ...s, account })),
    acceptConsent: (slug) => setSession((s) => ({ ...s, consent: { ...s.consent, [slug]: true } })),
    markVerified: (slug, profile) => setSession((s) => ({ ...s, profile, verified: { ...s.verified, [slug]: true } })),
    setForm: (slug, form) => setSession((s) => ({ ...s, forms: { ...s.forms, [slug]: form } })),
    resetService: (slug) => setSession((s) => ({ ...INITIAL, forms: { ...s.forms, [slug]: undefined } })),
  }), [session]);
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}
