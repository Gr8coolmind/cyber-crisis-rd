import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
const Home = lazy(() => import('./pages/Home'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Simulation = lazy(() => import('./pages/Simulation'));
const Evidence = lazy(() => import('./pages/Evidence'));
const ThreatIntelligence = lazy(() => import('./pages/ThreatIntelligence'));
const Assistant = lazy(() => import('./pages/Assistant'));
const Results = lazy(() => import('./pages/Results'));
const Review = lazy(() => import('./pages/Review'));
const About = lazy(() => import('./pages/About'));
const Phishing = lazy(() => import('./pages/Phishing'));
export default function App() {
  return (
    <ErrorBoundary>
      <HashRouter>
        <Suspense
          fallback={
            <div className="loading" role="status">
              Cargando Cyber Crisis RD…
            </div>
          }
        >
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="soc" element={<Dashboard />} />
              <Route path="simulacion" element={<Simulation />} />
              <Route path="evidencias" element={<Evidence />} />
              <Route path="inteligencia" element={<ThreatIntelligence />} />
              <Route path="phishing" element={<Phishing />} />
              <Route path="asistente" element={<Assistant />} />
              <Route path="revision" element={<Review />} />
              <Route path="informe" element={<Results />} />
              <Route path="acerca" element={<About />} />
              <Route
                path="*"
                element={
                  <div className="panel">
                    <h1>Vista no encontrada</h1>
                    <Link to="/">Volver al inicio</Link>
                  </div>
                }
              />
            </Route>
          </Routes>
        </Suspense>
      </HashRouter>
    </ErrorBoundary>
  );
}
