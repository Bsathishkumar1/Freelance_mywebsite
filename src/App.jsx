import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/common/ScrollToTop';
import HomePage from './pages/HomePage';

const IronEdgeDemo = lazy(() => import('./demos/iron-edge-fitness/IronEdgeDemo'));
const MediCareDemo = lazy(() => import('./demos/medicare-pharmacy/MediCareDemo'));
const TimberCraftDemo = lazy(() => import('./demos/timbercraft-interiors/TimberCraftDemo'));
const SpaceCraftDemo = lazy(() => import('./demos/spacecraft-interiors/SpaceCraftDemo'));
const UrbanBitesDemo = lazy(() => import('./demos/urban-bites/UrbanBitesDemo'));
const TrendZoneDemo = lazy(() => import('./demos/trendzone-retail/TrendZoneDemo'));

function DemoLoadingFallback() {
  return (
    <div className="min-h-screen bg-[#040714] text-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-9 h-9 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
        <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold">
          Loading Live Demo...
        </p>
      </div>
    </div>
  );
}

/**
 * Root router connecting WEBFORGE STUDIO portfolio homepage and all 6 lazy-loaded industry demos.
 */
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<DemoLoadingFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/demos/iron-edge-fitness" element={<IronEdgeDemo />} />
          <Route path="/demos/medicare-pharmacy" element={<MediCareDemo />} />
          <Route path="/demos/timbercraft-interiors" element={<TimberCraftDemo />} />
          <Route path="/demos/spacecraft-interiors" element={<SpaceCraftDemo />} />
          <Route path="/demos/urban-bites" element={<UrbanBitesDemo />} />
          <Route path="/demos/trendzone" element={<TrendZoneDemo />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
