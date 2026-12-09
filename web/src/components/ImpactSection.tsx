import { HandCoins, HeartHandshake, Sprout } from 'lucide-react';
import { impactStats } from '@/data/siteContent';
import type { ImpactIconName } from '@/data/siteContent';

function ImpactIcon({ name }: { name: ImpactIconName }) {
  switch (name) {
    case 'sprout':
      return <Sprout className="impact-icon" size={44} strokeWidth={1.25} aria-hidden="true" />;
    case 'coins':
      return <HandCoins className="impact-icon" size={44} strokeWidth={1.25} aria-hidden="true" />;
    case 'hands':
      return (
        <HeartHandshake className="impact-icon" size={44} strokeWidth={1.25} aria-hidden="true" />
      );
  }
}

export function ImpactSection() {
  return (
    <section className="impact-strip" id="impact" aria-label="Our impact">
      <div className="impact-wave-top" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path d="M0,48 C260,-6 620,66 960,40 C1180,23 1320,16 1440,32 L1440,90 L0,90 Z" />
        </svg>
      </div>

      <div className="impact-inner content-width">
        {impactStats.map((stat) => (
          <div className="impact-stat" key={stat.id}>
            <ImpactIcon name={stat.icon} />
            <p className="stat-title">
              <span>{stat.line1}</span>
              <br />
              <span>{stat.line2}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="impact-wave-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path d="M0,46 C340,74 680,14 1080,26 C1260,32 1360,44 1440,52 L1440,90 L0,90 Z" />
        </svg>
      </div>
    </section>
  );
}
