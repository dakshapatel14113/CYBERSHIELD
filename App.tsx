import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CyberBackground from '@/components/CyberBackground';
import Home from '@/pages/Home';
import SmartThreat from '@/pages/SmartThreat';
import KindnessGuardian from '@/pages/KindnessGuardian';
import PrivacyShield from '@/pages/PrivacyShield';
import TruthCheck from '@/pages/TruthCheck';
import CyberAcademy from '@/pages/CyberAcademy';
import CyberBuddy from '@/pages/CyberBuddy';
import InfoPage from '@/pages/InfoPage';
import { useScrollToTop } from '@/hooks/usePageMeta';

function ScrollToTop() {
  useScrollToTop();
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <CyberBackground />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/smartthreat" element={<SmartThreat />} />
            <Route path="/kindness" element={<KindnessGuardian />} />
            <Route path="/privacy" element={<PrivacyShield />} />
            <Route path="/truthcheck" element={<TruthCheck />} />
            <Route path="/academy" element={<CyberAcademy />} />
            <Route path="/buddy" element={<CyberBuddy />} />
            <Route path="/about" element={<InfoPage page="about" />} />
            <Route path="/privacy-policy" element={<InfoPage page="privacy-policy" />} />
            <Route path="/contact" element={<InfoPage page="contact" />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}
