import { useState } from 'react';
import { DonationModal } from '@/components/DonationModal';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { ContactSection } from '@/components/ContactSection';
import { HeroSection } from '@/components/HeroSection';
import { ImpactSection } from '@/components/ImpactSection';
import { InitiativesSection } from '@/components/InitiativesSection';
import { JoinSection } from '@/components/JoinSection';
import { MessagesSection } from '@/components/MessagesSection';
import { ReportsSection } from '@/components/ReportsSection';
import { StorySection } from '@/components/StorySection';

function App() {
  const [donationOpen, setDonationOpen] = useState(false);
  const [contactPrefill, setContactPrefill] = useState({ message: '', version: 0 });

  const handlePrefillContact = (message: string) => {
    setContactPrefill((current) => ({
      message,
      version: current.version + 1,
    }));
  };

  return (
    <div className="site-shell">
      <Header onDonateClick={() => setDonationOpen(true)} />

      <main id="top">
        <HeroSection onDonateClick={() => setDonationOpen(true)} />
        <ImpactSection />
        <StorySection />
        <MessagesSection />
        <InitiativesSection onSelectInitiative={handlePrefillContact} />
        <ReportsSection onRequestReport={handlePrefillContact} />
        <JoinSection onDonateClick={() => setDonationOpen(true)} />
        <ContactSection
          prefilledMessage={contactPrefill.message}
          prefillVersion={contactPrefill.version}
        />
      </main>

      <Footer />

      <DonationModal open={donationOpen} onClose={() => setDonationOpen(false)} />
    </div>
  );
}

export default App;
