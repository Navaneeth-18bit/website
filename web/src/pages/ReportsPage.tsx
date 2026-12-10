import { CardLink } from '@/components/CardLink';
import { AnimatedCard } from '@/components/AnimatedCard';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, BarChart3, BookOpen, FileText } from 'lucide-react';
import { formatEventDate, formatINR, formatMonthName, formatMonthYear } from '@/lib/formatters';
import { ANNUAL_REPORTS_LIST_QUERY, FINANCIAL_REPORTS_QUERY } from '@/lib/queries';
import { getImageUrl } from '@/lib/sanity';
import { useSanityQuery } from '@/lib/useSanityData';
import type { AnnualReportSummary, FinancialReport } from '@/types/sanity';

type ReportTab = 'annual' | 'financial';

export function ReportsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab: ReportTab = searchParams.get('tab') === 'financial' ? 'financial' : 'annual';
  const [activeTab, setActiveTab] = useState<ReportTab>(initialTab);

  const { data: annualReports, loading: annualLoading, error: annualError } = useSanityQuery<AnnualReportSummary[]>(
    ANNUAL_REPORTS_LIST_QUERY,
  );
  const { data: financialReports, loading: financialLoading, error: financialError } =
    useSanityQuery<FinancialReport[]>(FINANCIAL_REPORTS_QUERY);

  const years = useMemo(() => {
    if (!financialReports) return [];
    return Array.from(new Set(financialReports.map((r) => r.year))).sort((a, b) => b - a);
  }, [financialReports]);

  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    if (paramTab === 'financial' || paramTab === 'annual') {
      setActiveTab(paramTab);
    }
  }, [searchParams]);

  useEffect(() => {
    if (years.length === 0) return;
    if (selectedYear !== null && years.includes(selectedYear)) return;
    setSelectedYear(years[0]);
  }, [years, selectedYear]);

  const monthsForYear = useMemo(() => {
    if (!financialReports || selectedYear === null) return [];
    return financialReports
      .filter((r) => r.year === selectedYear)
      .sort((a, b) => b.month - a.month);
  }, [financialReports, selectedYear]);

  useEffect(() => {
    if (monthsForYear.length === 0) {
      setSelectedReportId(null);
      return;
    }
    if (selectedReportId && monthsForYear.some((m) => m._id === selectedReportId)) return;
    setSelectedReportId(monthsForYear[0]._id);
  }, [monthsForYear, selectedReportId]);

  const activeFinancial =
    monthsForYear.find((m) => m._id === selectedReportId) ?? monthsForYear[0] ?? null;

  const switchTab = (tab: ReportTab) => {
    setActiveTab(tab);
    setSearchParams(tab === 'financial' ? { tab: 'financial' } : {});
  };

  return (
    <main className="inner-page report-view" id="top">
      <section className="page-hero content-width">
        <p className="eyebrow">
          <span /> Transparency &amp; chronicles
        </p>
        <h1>
          Thanal <em>Reports.</em>
        </h1>
        <p className="page-intro">
          Read our annual report blogs and inspect monthly financial statements detailing every
          event’s revenue, expenses, and closing balances.
        </p>

        <div className="reports-tabs" role="tablist" aria-label="Report categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'annual'}
            className={activeTab === 'annual' ? 'year-pill active' : 'year-pill'}
            onClick={() => switchTab('annual')}
          >
            <BookOpen size={15} aria-hidden="true" />
            <span>Annual Reports (Blog)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'financial'}
            className={activeTab === 'financial' ? 'year-pill active' : 'year-pill'}
            onClick={() => switchTab('financial')}
          >
            <BarChart3 size={15} aria-hidden="true" />
            <span>Monthly Financial Reports</span>
          </button>
        </div>
      </section>

      <section className="page-body content-width">
        {activeTab === 'annual' ? (
          annualLoading ? (
            <div className="page-state-card">Loading annual reports…</div>
          ) : annualError ? (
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
          )
        ) : financialLoading ? (
          <div className="page-state-card">Loading financial reports…</div>
        ) : financialError ? (
          <div className="page-state-card">
            <BarChart3 size={28} strokeWidth={1.5} aria-hidden="true" />
            <h3>Financial reports are temporarily unavailable</h3>
            <p>Please check your connection and try again.</p>
          </div>
        ) : !financialReports || financialReports.length === 0 ? (
          <div className="page-state-card">
            <BarChart3 size={28} strokeWidth={1.5} aria-hidden="true" />
            <h3>No monthly financial reports published yet</h3>
            <p>Add Monthly Financial Reports in Sanity Studio to display transparent accounts here.</p>
          </div>
        ) : (
          <div className="financial-layout">
            <div className="financial-controls">
              <div className="financial-control-group">
                <span className="control-label">Select Year</span>
                <div className="pill-group">
                  {years.map((year) => (
                    <button
                      type="button"
                      key={year}
                      className={year === selectedYear ? 'year-pill active' : 'year-pill'}
                      onClick={() => setSelectedYear(year)}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </div>

              <div className="financial-control-group">
                <span className="control-label">Select Month</span>
                <div className="pill-group">
                  {monthsForYear.map((report) => (
                    <button
                      type="button"
                      key={report._id}
                      className={
                        report._id === activeFinancial?._id ? 'month-pill active' : 'month-pill'
                      }
                      onClick={() => setSelectedReportId(report._id)}
                    >
                      {formatMonthName(report.month)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {activeFinancial ? (
              <div className="financial-sheet">
                <div className="financial-sheet-header">
                  <h2>
                    {formatMonthYear(activeFinancial.month, activeFinancial.year)}
                  </h2>
                  <span>Monthly Statement</span>
                </div>

                <div className="finance-summary-grid">
                  <div className="finance-summary-card">
                    <span>Gross Revenue</span>
                    <strong>{formatINR(activeFinancial.grossRevenue)}</strong>
                  </div>
                  <div className="finance-summary-card">
                    <span>Gross Expense</span>
                    <strong>{formatINR(activeFinancial.grossExpense)}</strong>
                  </div>
                  <div className="finance-summary-card">
                    <span>Gross Profit</span>
                    <strong
                      className={
                        activeFinancial.grossProfit < 0 ? 'amount-negative' : 'amount-positive'
                      }
                    >
                      {formatINR(activeFinancial.grossProfit)}
                    </strong>
                  </div>
                </div>

                <div className="finance-balances-grid">
                  <div className="balance-card">
                    <span>Closing Balance in Bank Account</span>
                    <strong>{formatINR(activeFinancial.closingBalanceInAccount)}</strong>
                  </div>
                  <div className="balance-card">
                    <span>Closing Balance in Hand</span>
                    <strong>{formatINR(activeFinancial.closingBalanceInHand)}</strong>
                  </div>
                </div>

                <div className="finance-table-section">
                  <h3>Event-by-Event Breakdown</h3>
                  {activeFinancial.events && activeFinancial.events.length > 0 ? (
                    <div className="finance-table-wrap">
                      <table className="finance-table">
                        <thead>
                          <tr>
                            <th>Event / Activity</th>
                            <th>Revenue</th>
                            <th>Expense</th>
                            <th>Profit / Surplus</th>
                          </tr>
                        </thead>
                        <tbody>
                          {activeFinancial.events.map((item) => (
                            <tr key={item._key}>
                              <td>{item.eventName}</td>
                              <td>
                                {typeof item.revenue === 'number' ? formatINR(item.revenue) : '—'}
                              </td>
                              <td>
                                {typeof item.expense === 'number' ? formatINR(item.expense) : '—'}
                              </td>
                              <td className={item.profit < 0 ? 'amount-negative' : 'amount-positive'}>
                                {formatINR(item.profit)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="finance-empty-note">
                      No individual event entries recorded for this month.
                    </p>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        )}
      </section>
    </main>
  );
}
