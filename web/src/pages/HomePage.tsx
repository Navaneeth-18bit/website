import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { EventsSection } from '@/components/EventsSection';
import { GallerySection } from '@/components/GallerySection';
import { CoreMembersSection } from '@/components/CoreMembersSection';
import { ContactSection } from '@/components/ContactSection';
import { HeroSection } from '@/components/HeroSection';
import { ImpactSection } from '@/components/ImpactSection';
import { InitiativesSection } from '@/components/InitiativesSection';
import { JoinSection } from '@/components/JoinSection';
import { MessagesSection } from '@/components/MessagesSection';
import { ReportsSection } from '@/components/ReportsSection';
import { StorySection } from '@/components/StorySection';
import { ANNUAL_REPORTS_LIST_QUERY, HOME_PAGE_QUERY, OPINIONS_QUERY } from '@/lib/queries';
import { useSanityQuery } from '@/lib/useSanityData';
import type { AnnualReportSummary, HomePageData, OpinionCard } from '@/types/sanity';

type HomePageProps = {
  onDonateClick: () => void;
};

export function HomePage({ onDonateClick }: HomePageProps) {
  const [contactPrefill, setContactPrefill] = useState({ message: '', version: 0 });
  const location = useLocation();

  const { data: homePage } = useSanityQuery<HomePageData | null>(HOME_PAGE_QUERY);
  const { data: opinions } = useSanityQuery<OpinionCard[] | null>(OPINIONS_QUERY);
  const {
    data: annualReports,
    loading: reportsLoading,
    error: reportsError,
  } = useSanityQuery<AnnualReportSummary[] | null>(
    ANNUAL_REPORTS_LIST_QUERY,
  );

  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.slice(1);
      const target = document.getElementById(sectionId);
      if (target) {
        window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 60);
      }
    }
  }, [location.hash]);

  const handlePrefillContact = (message: string) => {
    setContactPrefill((current) => ({
      message,
      version: current.version + 1,
    }));
  };

  return (
    <main id="top">
      <HeroSection slideshowMedia={homePage?.slideshowMedia} onDonateClick={onDonateClick} />
      <ImpactSection homePage={homePage} />
      <StorySection />
      <MessagesSection opinions={opinions} />
      <InitiativesSection onSelectInitiative={handlePrefillContact} />
      <GallerySection media={homePage?.galleryMedia ?? homePage?.slideshowMedia} />
      <EventsSection />
      <CoreMembersSection />
      <ReportsSection
        annualReports={annualReports}
        loading={reportsLoading}
        error={reportsError}
      />
      <JoinSection onDonateClick={onDonateClick} />
      <ContactSection
        prefilledMessage={contactPrefill.message}
        prefillVersion={contactPrefill.version}
      />
    </main>
  );
}
