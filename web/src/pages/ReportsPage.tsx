import { CardLink } from '@/components/CardLink';
import { AnimatedCard } from '@/components/AnimatedCard';
import { Navigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { formatEventDate } from '@/lib/formatters';
import { ANNUAL_REPORTS_LIST_QUERY } from '@/lib/queries';
import { getImageUrl } from '@/lib/sanity';
import { useSanityQuery } from '@/lib/useSanityData';
import type { AnnualReportSummary } from '@/types/sanity';

export function ReportsPage() {
  const [searchParams] = useSearchParams();
  const { data: annualReports, loading, error } = useSanityQuery<AnnualReportSummary[]>(
    ANNUAL_REPORTS_LIST_QUERY,
  );

  if (searchParams.get('tab') === 'financial') {
    return <Navigate to="/finances" replace />;
  }

  return (
    <main className="inner-page report-view" id="top">
      <section className="page-hero content-width">
        <p className="eyebrow">
          <span /> Our journey in pages
        </p>
        <h1>
          Annual <em>Reports.</em>
        </h1>
        <p className="page-intro">
          Read our annual report blogs chronicling each academic year’s initiatives, volunteers,
          and community milestones.
        </p>
      </section>

      <section className="page-body content-width">
        {loading ? (
          <div className="page-state-card">Loading annual reports…</div>
        ) : error ? (
          <div className="page-state-card">
            <FileText size={28} strokeWidth={1.5} aria-hidden="true" />
            <h3>Annual reports are temporarily unavailable</h3>
            <p>Please check your connection and try again.</p>
          </div>
        ) : !annualReports || annualReports.length === 0 ? (
          <div className="page-state-card">
            <FileText size={28} strokeWidth={1.5} aria-hidden="true" />
            <h3>No annual reports published yet</h3>
            <p>Publish Annual Reports in Sanity Studio to read them here as blog posts.</p>
          </div>
        ) : (
          <div className="annual-reports-grid">
            {annualReports.map((report) => {
              const coverUrl = getImageUrl(report.coverImage, {
                width: 900,
                height: 550,
                fit: 'crop',
              });
              return (
                <AnimatedCard className="report-card" key={report._id}>
                  <CardLink
                    title={report.title}
                    to={`/reports/annual/${report.slug}`}
                    className="report-card-link"
                  >
                    <div
                      className="report-cover"
                      style={
                        coverUrl
                          ? {
                              backgroundImage: `linear-gradient(180deg, rgba(16,45,38,0.45), rgba(16,45,38,0.88)), url(${coverUrl})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center',
                            }
                          : undefined
                      }
                    >
                      <FileText size={27} strokeWidth={1.2} />
                      <span>
                        THANAL
                        <br />
                        MEC
                      </span>
                      <strong>{report.year}</strong>
                      <i>Annual report</i>
                    </div>

                    <div className="report-content">
                      <p className="report-year">
                        {report.year} · {formatEventDate(report.publishedAt)}
                      </p>
                      <h3>{report.title}</h3>
                      <p>{report.summary || 'Read the full annual report blog.'}</p>
                      <div className="report-footer">
                        <span>Annual Report Blog</span>
                        <span className="report-read-cta">
                          Read article <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </CardLink>
                </AnimatedCard>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
