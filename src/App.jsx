import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Landing from './pages/Landing.jsx';
import NotFound from './pages/NotFound.jsx';
import { SERVICES } from './config/services.js';
import { useFlow } from './context/FlowContext.jsx';

// Everything after the landing page is code-split.
const Intro = lazy(() => import('./pages/Intro.jsx'));
const Consent = lazy(() => import('./pages/Consent.jsx'));
const Verify = lazy(() => import('./pages/Verify.jsx'));
const ServiceForm = lazy(() => import('./pages/ServiceForm.jsx'));
const Terms = lazy(() => import('./pages/Terms.jsx'));

/** Resolves :slug to a service config and enforces step order (consent -> verify -> form -> terms). */
function Step({ view: View, need }) {
  const { slug } = useParams();
  const flow = useFlow();
  const service = SERVICES[slug];
  if (!service) return <NotFound />;
  if (need === 'consent' && !flow.session.consent[slug]) return <Navigate to={`/${slug}`} replace />;
  if (need === 'verified' && !flow.session.verified[slug]) return <Navigate to={`/${slug}/verify`} replace />;
  return <View service={service} />;
}
function Entry() {
  const { slug } = useParams();
  const s = SERVICES[slug];
  if (!s) return <NotFound />;
  return <Navigate to={`/${slug}/${s.intro ? 'requirements' : 'consent'}`} replace />;
}

export default function App() {
  return (
    <Suspense fallback={<p className="loading" role="status">Loading…</p>}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path=":slug" element={<Entry />} />
          <Route path=":slug/requirements" element={<Step view={Intro} />} />
          <Route path=":slug/consent" element={<Step view={Consent} />} />
          <Route path=":slug/verify" element={<Step view={Verify} need="consent" />} />
          <Route path=":slug/form" element={<Step view={ServiceForm} need="verified" />} />
          <Route path=":slug/terms" element={<Step view={Terms} need="verified" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
