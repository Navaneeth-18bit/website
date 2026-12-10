import { RevealSection } from '@/components/RevealSection';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TeamGrid } from '@/components/TeamGrid';
import { CORE_TEAM_PREVIEW_QUERY } from '@/lib/queries';
import { useSanityQuery } from '@/lib/useSanityData';
import type { CoreTeamYear } from '@/types/sanity';

export function CoreMembersSection() {
  const { data, loading, error } =
    useSanityQuery<Pick<CoreTeamYear, 'year' | 'members'>>(CORE_TEAM_PREVIEW_QUERY);

  return (
    <RevealSection id="core-members" className="content-width core-members-section" aria-labelledby="core-members-title">
      <div className="section-heading-row">
        <div>
          {data?.year && <p className="eyebrow"><span /> {data.year}</p>}
          <h2 id="core-members-title">Core <em>members.</em></h2>
        </div>
        <Link className="text-link" to="/core-team">
          View more members <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
      {data?.members?.length ? (
        <TeamGrid members={data.members} />
      ) : (
        <p className="page-state-card" role="status">
          {loading ? 'Loading core members…' : error ? 'Core members could not be loaded.' : 'No core members have been published yet.'}
        </p>
      )}
    </RevealSection>
  );
}
