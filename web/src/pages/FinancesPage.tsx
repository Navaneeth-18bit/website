import { useEffect, useMemo, useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { formatINR, formatMonthName, formatMonthYear } from '@/lib/formatters';
import { FINANCIAL_REPORTS_QUERY } from '@/lib/queries';
import { useSanityQuery } from '@/lib/useSanityData';
import type { FinancialReport } from '@/types/sanity';

export function FinancesPage() {
  const { data: financialReports, loading, error } =
    useSanityQuery<FinancialReport[]>(FINANCIAL_REPORTS_QUERY);

  const years = useMemo(() => {
    if (!financialReports) return [];
    return Array.from(new Set(financialReports.map((r) => r.year))).sort((a, b) => b - a);
  }, [financialReports]);

  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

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

  return (
    <main className="inner-page report-view" id="top">
      <section className="page-hero content-width">
        <p className="eyebrow">
          <span /> Financial transparency
        </p>
        <h1>
          Monthly <em>Finances.</em>
        </h1>
        <p className="page-intro">
          Inspect month-by-month financial statements detailing every event’s revenue, expenses,
          gross totals, and closing bank and cash balances.
        </p>
      </section>

      <section className="page-body content-width">
        {loading ? (
          <div className="page-state-card">Loading financial reports…</div>
        ) : error ? (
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
                  <h2>{formatMonthYear(activeFinancial.month, activeFinancial.year)}</h2>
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
                              <td
                                className={item.profit < 0 ? 'amount-negative' : 'amount-positive'}
                              >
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
