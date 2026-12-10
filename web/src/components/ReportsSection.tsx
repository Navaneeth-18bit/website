import { CardLink } from '@/components/CardLink';
import { RevealSection } from '@/components/RevealSection';
import { AnimatedCard } from '@/components/AnimatedCard';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { getImageUrl } from '@/lib/sanity';
import type { AnnualReportSummary } from '@/types/sanity';

type ReportsSectionProps = {
  annualReports?: AnnualReportSummary[] | null;
  loading?: boolean;
  error?: Error | null;
};

export function ReportsSection({ annualReports, loading, error }: ReportsSectionProps) {
  const displayReports = annualReports ? annualReports.slice(0, 3) : [];

  return (
    <RevealSection className="reports-section">
      <div className="content-width" id="reports">
        <div className="section-heading-row reports-heading">
          <div>
            <p className="eyebrow">
              <span /> Our journey in pages
            </p>
            <h2>
              Stories worth
              <br />
              <em>remembering.</em>
            </h2>
          </div>
          <div className="reports-heading-side">
            <p>
              Explore our annual reports chronicling each year’s milestones, people, and
              initiatives.
            </p>
            <Link to="/reports" className="text-link">
              All annual reports <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="page-state-card">Loading annual reports…</div>
        ) : error ? (
          <div className="page-state-card">
            Could not load annual reports right now. Please try again shortly.
          </div>
        ) : displayReports.length === 0 ? (
          <div className="page-state-card">
            <FileText size={28} strokeWidth={1.5} aria-hidden="true" />
            <h3>No annual reports published yet</h3>
            <p>Publish Annual Reports in Sanity Studio to feature them here.</p>
          </div>
        ) : (
          <div className="reports-grid">
            {displayReports.map((report, index) => {
              const coverUrl = getImageUrl(report.coverImage, {
                width: 800,
                height: 500,
                fit: 'crop',
              });
              return (
                <AnimatedCard
                  className={`report-card ${index === 0 ? 'featured-report' : ''}`}
                  key={report._id}
                >
                  <CardLink title={report.title} to={`/reports/annual/${report.slug}`} className="report-card-link">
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
                      <p className="report-year">{report.year}</p>
                      <h3>{report.title}</h3>
                      <p>{report.summary || 'Read the complete annual report blog.'}</p>
                      <div className="report-footer">
                        <span>Annual Report Blog</span>
                        <span className="report-read-cta">
                          Read report <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </CardLink>
                </AnimatedCard>
              );
            })}
          </div>
        )}
      </div>
    </RevealSection>
  );
}
