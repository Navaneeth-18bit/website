import { Download, FileText } from 'lucide-react';
import { reports } from '@/data/siteContent';

type ReportsSectionProps = {
  onRequestReport: (message: string) => void;
};

export function ReportsSection({ onRequestReport }: ReportsSectionProps) {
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
          <p>
            Explore the work, people and moments behind every contribution. Our annual reports keep
            the circle informed.
          </p>
        </div>

        <div className="reports-grid">
          {reports.map((report, index) => (
            <article
              className={`report-card ${index === 0 ? 'featured-report' : ''}`}
              key={report.year}
            >
              <div className="report-cover">
                <FileText size={27} strokeWidth={1.2} />
                <span>
                  THANAL
                  <br />
                  MEC
                </span>
                <strong>{report.year}</strong>
                <i>{report.category}</i>
              </div>

              <div className="report-content">
                <p className="report-year">{report.year}</p>
                <h3>{report.title}</h3>
                <p>{report.summary}</p>
                <div className="report-footer">
                  <span>{report.highlight}</span>
                  <a
                    href="#contact"
                    aria-label={`Request the ${report.year} report`}
                    onClick={() =>
                      onRequestReport(`I would like to request a copy of the ${report.year} report.`)
                    }
                  >
                    Request copy <Download size={14} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
