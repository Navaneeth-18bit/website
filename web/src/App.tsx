import { useLayoutEffect, useState } from 'react';
import { createBrowserRouter, RouterProvider, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { House } from 'lucide-react';
import { DonationModal } from '@/components/DonationModal';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { SiteProvider } from '@/lib/SiteContext';
import { AnnualReportDetailPage } from '@/pages/AnnualReportDetailPage';
import { CoreTeamPage } from '@/pages/CoreTeamPage';
import { EventDetailPage } from '@/pages/EventDetailPage';
import { EventsPage } from '@/pages/EventsPage';
import { FinancesPage } from '@/pages/FinancesPage';
import { HomePage } from '@/pages/HomePage';
import { ReportsPage } from '@/pages/ReportsPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const [donationOpen, setDonationOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="site-shell">
      <ScrollManager />
      <Header onDonateClick={() => setDonationOpen(true)} />
      {pathname !== '/' && (
        <div className="content-width home-return">
          <Link to="/" className="back-link">
            <House size={15} aria-hidden="true" /> Home
          </Link>
        </div>
      )}

      <Routes>
        <Route path="/" element={<HomePage onDonateClick={() => setDonationOpen(true)} />} />
        <Route path="/core-team" element={<CoreTeamPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:slug" element={<EventDetailPage />} />
        <Route path="/finances" element={<FinancesPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/reports/annual/:slug" element={<AnnualReportDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />

      <DonationModal open={donationOpen} onClose={() => setDonationOpen(false)} />
    </div>
  );
}

const router = createBrowserRouter([{ path: "*", element: <AppShell /> }]);

function App() {
  return <SiteProvider><RouterProvider router={router} /></SiteProvider>;
}

export default App;
