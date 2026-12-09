import { HandCoins, HeartPulse, UtensilsCrossed } from 'lucide-react';
import { formatCount, formatINR } from '@/lib/formatters';
import type { HomePageData } from '@/types/sanity';

type ImpactSectionProps = {
  homePage?: HomePageData | null;
};

export function ImpactSection({ homePage }: ImpactSectionProps) {
  const stats = [
    {
      id: 'charity-spent',
      icon: <HandCoins className="impact-icon" size={44} strokeWidth={1.25} aria-hidden="true" />,
      value:
        typeof homePage?.totalCharitySpent === 'number'
          ? formatINR(homePage.totalCharitySpent)
          : null,
      label: homePage?.totalCharitySpentLabel?.trim() || 'Total amount spent for charity',
    },
    {
      id: 'food-packets',
      icon: (
        <UtensilsCrossed className="impact-icon" size={44} strokeWidth={1.25} aria-hidden="true" />
      ),
      value:
        typeof homePage?.foodPacketsDonated === 'number'
          ? `${formatCount(homePage.foodPacketsDonated)}+`
          : null,
      label: homePage?.foodPacketsDonatedLabel?.trim() || 'Food packets donated',
    },
    {
      id: 'dialysis-kits',
      icon: <HeartPulse className="impact-icon" size={44} strokeWidth={1.25} aria-hidden="true" />,
      value:
        typeof homePage?.dialysisKitsDonated === 'number'
          ? `${formatCount(homePage.dialysisKitsDonated)}+`
          : null,
      label: homePage?.dialysisKitsDonatedLabel?.trim() || 'Dialysis kits donated',
    },
  ];

  const availableStats = stats.filter((stat) => stat.value !== null);

  if (availableStats.length === 0) return null;

  return (
    <section className="impact-strip" id="impact" aria-label="Our impact">
      <div className="impact-wave-top" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path d="M0,48 C260,-6 620,66 960,40 C1180,23 1320,16 1440,32 L1440,90 L0,90 Z" />
        </svg>
      </div>

      <div className="impact-inner content-width">
        {availableStats.map((stat) => (
          <div className="impact-stat" key={stat.id}>
            {stat.icon}
            <strong className="stat-number">{stat.value}</strong>
            <p className="stat-title">{stat.label}</p>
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
