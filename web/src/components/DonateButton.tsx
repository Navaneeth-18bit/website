import type { ReactNode } from 'react';
import { HandHeart, Heart } from 'lucide-react';
import StarBorder from './StarBorder';

export function DonateButton({ className, onClick, children }: {
  className: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <StarBorder className={`donate-action ${className}`} onClick={onClick}
      radius={999} hover="reveal" color="#ffe4a6" glow={0.35} clickPulse={false}>
      <span className="giving-hand" aria-hidden="true">
        <HandHeart size={17} />
        <Heart className="giving-heart" size={10} fill="currentColor" />
      </span>
      {children}
    </StarBorder>
  );
}
