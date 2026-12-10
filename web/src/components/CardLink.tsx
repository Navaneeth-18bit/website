import { useReducedMotion } from 'motion/react';
import { Link, useViewTransitionState, type LinkProps } from 'react-router-dom';

type CardLinkProps = Pick<LinkProps, 'to' | 'children' | 'className'> & { title: string };

export function CardLink({ to, children, className, title }: CardLinkProps) {
  const reducedMotion = useReducedMotion();
  const transitioning = useViewTransitionState(to);

  return (
    <Link
      to={to}
      className={className}
      state={{ previewTitle: title }}
      viewTransition={!reducedMotion}
      style={{ viewTransitionName: transitioning ? 'report-card' : undefined }}
    >
      {children}
    </Link>
  );
}
