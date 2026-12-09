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
  const displayReports = annualReports?.slice(0, 3) ?? [];

  return (
    <section className="reports-section" id="reports">
      <div className="content-width">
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
              Explore our annual report blogs and monthly financial transparency statements.
            </p>
            <Link to="/reports" className="text-link">
              All annual &amp; financial reports <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="reports-grid">
          {error ? (
            <div className="page-state-card reports-empty-state">
              <FileText size={25} strokeWidth={1.5} aria-hidden="true" />
              <h3>Annual reports are temporarily unavailable</h3>
              <p>Please check your connection and try again.</p>
            </div>
          ) : loading ? (
            <div className="page-state-card reports-empty-state">Loading annual reports…</div>
          ) : displayReports.length > 0 ? (
            displayReports.map((report, index) => {
                const coverUrl = getImageUrl(report.coverImage, { width: 800, height: 500, fit: 'crop' });
                return (
                  <article
                    className={`report-card ${index === 0 ? 'featured-report' : ''}`}
                    key={report._id}
                  >
                    <Link to={`/reports/annual/${report.slug}`} className="report-card-link">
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
                    </Link>
                  </article>
                );
              })
          ) : (
            <div className="page-state-card reports-empty-state">
              <FileText size={25} strokeWidth={1.5} aria-hidden="true" />
              <h3>No annual reports published yet</h3>
              <p>New annual reports will appear here when they are published.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
