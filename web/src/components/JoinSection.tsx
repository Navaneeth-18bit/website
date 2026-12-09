import { ArrowRight, Heart } from 'lucide-react';

type JoinSectionProps = {
  onDonateClick: () => void;
};

export function JoinSection({ onDonateClick }: JoinSectionProps) {
  return (
    <section className="join-section content-width">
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
          <button type="button" className="button button-amber" onClick={onDonateClick}>
            Join the movement <ArrowRight size={17} />
          </button>
        </div>

        <Heart className="join-heart" size={145} strokeWidth={0.7} aria-hidden="true" />
      </div>
    </section>
  );
}
