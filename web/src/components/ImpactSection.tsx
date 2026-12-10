import { RevealSection } from '@/components/RevealSection';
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

  return (
    <RevealSection className="impact-strip" id="impact" aria-label="Our impact">
      <div className="impact-wave-top" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path d="M0,20 C440,-46 990,134 1440,70 L1440,90 L0,90 Z" />
        </svg>
      </div>

      <div className="impact-inner content-width">
        {stats.map((stat) => (
          <div className="impact-stat" key={stat.id}>
            {stat.icon}
            <p className="stat-title">
              {stat.value && <strong>{stat.value} </strong>}
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="impact-wave-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path d="M0,69 C300,139 654,-26 960,10 C1144,30 1296,64 1440,82 L1440,90 L0,90 Z" />
        </svg>
      </div>
    </RevealSection>
  );
}
