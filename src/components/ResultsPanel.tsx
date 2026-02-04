import { LeaseBreakFeeResult } from '../logic/leaseBreakFeeCalculations';
interface Props { result: LeaseBreakFeeResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (<div className="results-panel"><h2>Estimated Lease Break Fee</h2>
        <div className="hero-number">{fmt(result.totalFeeLow)} &ndash; {fmt(result.totalFeeHigh)}</div>
        <div className="hero-label">Estimated total cost to break your lease</div>
        <div className="secondary-results">
            <div className="secondary-stat"><div className="stat-value">{fmt(result.contractualPenaltyLow)}</div><div className="stat-label">Penalty Low</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.avgTotalFee)}</div><div className="stat-label">Midpoint Estimate</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.contractualPenaltyHigh)}</div><div className="stat-label">Penalty High</div></div>
        </div>
        <p style={{ fontSize: '0.7rem', opacity: 0.75, marginTop: 'var(--space-4)' }}>Informational estimate only &mdash; not legal or financial advice.</p>
    </div>);
}
