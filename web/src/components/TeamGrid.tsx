import { AnimatedCard } from '@/components/AnimatedCard';
import { getImageUrl } from '@/lib/sanity';
import type { TeamMember } from '@/types/sanity';

export function TeamGrid({ members }: { members: TeamMember[] }) {
  return (
    <div className="team-grid">
      {members.map((member, index) => {
        const photoUrl = getImageUrl(member.photo, {
          width: 600,
          height: 600,
          fit: 'crop',
        });
        return (
          <AnimatedCard className="team-card" key={`${member._id}-${index}`}>
            <div className="team-photo-wrap">
              {photoUrl ? (
                <img src={photoUrl} alt={member.name} loading="lazy" />
              ) : (
                <div className="team-photo-fallback" aria-hidden="true">
                  {member.name?.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div className="team-card-body">
              <h3>{member.name}</h3>
              <p>{member.position}</p>
            </div>
          </AnimatedCard>
        );
      })}
    </div>
  );
}
