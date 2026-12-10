import { ArrowRight, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RevealSection } from '@/components/RevealSection';
import { formatINR, formatMonthYear } from '@/lib/formatters';
import { FINANCIAL_REPORTS_QUERY } from '@/lib/queries';
import { useSanityQuery } from '@/lib/useSanityData';
import type { FinancialReport } from '@/types/sanity';

export function FinancesSection() {
  const { data: financialReports, loading, error } =
    useSanityQuery<FinancialReport[]>(FINANCIAL_REPORTS_QUERY);

  const latest = financialReports?.[0] ?? null;

  return (
    <RevealSection
      id="finances"
      className="finances-section"
      aria-labelledby="finances-heading"
    >
      <div className="content-width">
        <div className="section-heading-row finances-heading">
          <div>
            <p className="eyebrow">
              <span /> Financial transparency
            </p>
            <h2 id="finances-heading">
              Every rupee,
              <br />
              <em>accounted for.</em>
            </h2>
          </div>
          <div className="reports-heading-side">
            <p>
              Monthly statements detailing each event’s revenue, expenses, and closing balances.
            </p>
            <Link to="/finances" className="text-link">
              All monthly finances <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="page-state-card" role="status">
            Loading financial reports…
          </div>
        ) : error ? (
          <div className="page-state-card" role="status">
            Could not load financial reports right now. Please try again shortly.
          </div>
        ) : !latest ? (
          <div className="page-state-card">
            <BarChart3 size={28} strokeWidth={1.5} aria-hidden="true" />
            <h3>No monthly financial reports published yet</h3>
            <p>Add Monthly Financial Reports in Sanity Studio to display transparent accounts here.</p>
          </div>
        ) : (
          <div className="financial-sheet finances-preview-sheet">
            <div className="financial-sheet-header">
              <div>
                <span className="finances-preview-badge">Latest Monthly Statement</span>
                <h3>{formatMonthYear(latest.month, latest.year)}</h3>
              </div>
              <Link to="/finances" className="text-link">
                Full breakdown ({latest.events?.length ?? 0} events){' '}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="finance-summary-grid">
              <div className="finance-summary-card">
                <span>Gross Revenue</span>
                <strong>{formatINR(latest.grossRevenue)}</strong>
              </div>
              <div className="finance-summary-card">
                <span>Gross Expense</span>
                <strong>{formatINR(latest.grossExpense)}</strong>
              </div>
              <div className="finance-summary-card">
                <span>Gross Profit</span>
                <strong className={latest.grossProfit < 0 ? 'amount-negative' : 'amount-positive'}>
                  {formatINR(latest.grossProfit)}
                </strong>
              </div>
            </div>

            <div className="finance-balances-grid finances-preview-balances">
              <div className="balance-card">
                <span>Closing Balance in Bank Account</span>
                <strong>{formatINR(latest.closingBalanceInAccount)}</strong>
              </div>
              <div className="balance-card">
                <span>Closing Balance in Hand</span>
                <strong>{formatINR(latest.closingBalanceInHand)}</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </RevealSection>
  );
}
