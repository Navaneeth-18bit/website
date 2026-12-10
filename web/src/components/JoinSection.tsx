import { RevealSection } from '@/components/RevealSection';
import { DonateButton } from '@/components/DonateButton';
import { ArrowRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteData } from '@/lib/useSanityData';

type JoinSectionProps = {
  onDonateClick: () => void;
};

export function JoinSection({ onDonateClick }: JoinSectionProps) {
  const { siteSettings } = useSiteData();
  const donationsEnabled = siteSettings?.donationsEnabled !== false;

  return (
    <RevealSection className="join-section content-width">
      <div className="join-inner">
        <div>
          <p className="eyebrow light">
            <span /> Your next small step
          </p>
          <h2>
            Kindness is
            <br />
            <em>contagious.</em>
          </h2>
        </div>

        <div className="join-copy">
          <p>
            You don’t need a grand plan to make a difference. Start with what you have, where you
            are, and join a growing circle of people who care.
          </p>
          {donationsEnabled ? (
            <DonateButton className="button button-amber" onClick={onDonateClick}>
              Join the movement
            </DonateButton>
          ) : (
            <Link to="/events" className="button button-amber">
              Explore our events <ArrowRight size={17} />
            </Link>
          )}
        </div>

        <Heart className="join-heart" size={145} strokeWidth={0.7} aria-hidden="true" />
      </div>
    </RevealSection>
  );
}
