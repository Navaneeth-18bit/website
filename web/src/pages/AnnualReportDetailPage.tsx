import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import { RichTextContent } from '@/components/RichTextContent';
import { formatEventDate } from '@/lib/formatters';
import { ANNUAL_REPORT_DETAIL_QUERY } from '@/lib/queries';
import { getImageUrl } from '@/lib/sanity';
import { useSanityQuery } from '@/lib/useSanityData';
import type { AnnualReportDetail } from '@/types/sanity';

export function AnnualReportDetailPage() {
  const previewTitle = useLocation().state?.previewTitle;
  const { slug } = useParams<{ slug: string }>();
  const { data: report, loading, error } = useSanityQuery<AnnualReportDetail | null>(
    ANNUAL_REPORT_DETAIL_QUERY,
    { slug: slug ?? '' },
    Boolean(slug),
  );

  const coverUrl = getImageUrl(report?.coverImage, { width: 1500 });

  return (
    <main className="inner-page report-view" id="top">
      <div className="content-width detail-container">
        <Link to="/reports" className="back-link">
          <ArrowLeft size={16} /> Back to Annual Reports
        </Link>

        {loading ? (
          <div className="page-state-card" role="status">
            {typeof previewTitle === 'string' && <h1>{previewTitle}</h1>}
            Loading annual report…
          </div>
        ) : error || !report ? (
          <div className="page-state-card">
            <h3>Annual report not found</h3>
            <p>This report may have been moved or is not published yet in Sanity Studio.</p>
          </div>
        ) : (
          <article className="detail-article">
            <header className="detail-header">
              <p className="eyebrow">
                <span /> {report.year} · <Calendar size={12} aria-hidden="true" />{' '}
                {formatEventDate(report.publishedAt)}
              </p>
              <h1>{report.title}</h1>
              {report.summary ? <p className="detail-summary">{report.summary}</p> : null}
            </header>

            {coverUrl ? (
              <div className="detail-cover">
                <img src={coverUrl} alt={report.title} />
              </div>
            ) : null}

            <div className="detail-prose">
              <RichTextContent value={report.content} />
            </div>
          </article>
        )}
      </div>
    </main>
  );
}
