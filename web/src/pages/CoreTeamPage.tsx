import { useEffect, useState } from 'react';
import { Users } from 'lucide-react';
import { CORE_TEAMS_QUERY } from '@/lib/queries';
import { getImageUrl } from '@/lib/sanity';
import { useSanityQuery } from '@/lib/useSanityData';
import type { CoreTeamYear } from '@/types/sanity';

export function CoreTeamPage() {
  const { data: teams, loading, error } = useSanityQuery<CoreTeamYear[]>(CORE_TEAMS_QUERY);
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);

  useEffect(() => {
    if (!teams || teams.length === 0) return;
    if (selectedTeamId && teams.some((t) => t._id === selectedTeamId)) return;

    const current = teams.find((t) => t.isCurrent) ?? teams[0];
    setSelectedTeamId(current._id);
  }, [teams, selectedTeamId]);

  const activeTeam = teams?.find((t) => t._id === selectedTeamId) ?? teams?.[0] ?? null;

  return (
    <main className="inner-page" id="top">
      <section className="page-hero content-width">
        <p className="eyebrow">
          <span /> Leadership &amp; volunteers
        </p>
        <h1>
          People behind <em>Thanal.</em>
        </h1>
        <p className="page-intro">
          Every academic year, a dedicated student core team coordinates drives, collections,
          dialysis support, and campus outreach at MEC.
        </p>

        {teams && teams.length > 0 ? (
          <div className="year-filter-bar" role="tablist" aria-label="Select core team year">
            {teams.map((team) => {
              const active = team._id === activeTeam?._id;
              return (
                <button
                  key={team._id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={active ? 'year-pill active' : 'year-pill'}
                  onClick={() => setSelectedTeamId(team._id)}
                >
                  <span>{team.year}</span>
                  {team.isCurrent ? <small>Current</small> : null}
                </button>
              );
            })}
          </div>
        ) : null}
      </section>

      <section className="page-body content-width">
        {loading ? (
          <div className="page-state-card">Loading core team…</div>
        ) : error ? (
          <div className="page-state-card">
            Could not load core team right now. Please check your Sanity connection.
          </div>
        ) : !activeTeam ? (
          <div className="page-state-card">
            <Users size={28} strokeWidth={1.5} aria-hidden="true" />
            <h3>No core team published yet</h3>
            <p>Add a Core Team year and its members in Sanity Studio to display them here.</p>
          </div>
        ) : (
          <>
            <div className="team-year-header">
              <h2>
                Core Team <em>{activeTeam.year}</em>
              </h2>
              <span>{activeTeam.members?.length ?? 0} members</span>
            </div>

            {activeTeam.members && activeTeam.members.length > 0 ? (
              <div className="team-grid">
                {activeTeam.members.map((member, index) => {
                  const photoUrl = getImageUrl(member.photo, {
                    width: 600,
                    height: 700,
                    fit: 'crop',
                  });
                  return (
                    <article className="team-card" key={`${member._id}-${index}`}>
                      <div className="team-photo-wrap">
                        {photoUrl ? (
                          <img src={photoUrl} alt={member.name} loading="lazy" />
                        ) : (
                          <div className="team-photo-fallback" aria-hidden="true">
                            {member.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>
                      <div className="team-card-body">
                        <h3>{member.name}</h3>
                        <p>{member.position}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="page-state-card">No members added for {activeTeam.year} yet.</div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
