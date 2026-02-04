import { LeaseBreakFeeResult, LeaseBreakFeeInput } from '../logic/leaseBreakFeeCalculations';
interface Props { result: LeaseBreakFeeResult; inputs: LeaseBreakFeeInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const clauseLabels = {
        flat_fee: 'Flat Fee',
        months_rent: 'Months of Rent',
        remaining_rent: 'Remaining Rent',
        none: 'No Clause',
    } as const;
    const likelihoodLabels = {
        high: 'High',
        medium: 'Medium',
        low: 'Low',
    } as const;
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Monthly Rent</td><td style={{ textAlign: 'right' }}>{fmt(inputs.monthlyRent)}</td></tr>
        <tr><td>Months Remaining</td><td style={{ textAlign: 'right' }}>{inputs.monthsRemaining}</td></tr>
        <tr><td>Termination Clause</td><td style={{ textAlign: 'right' }}>{clauseLabels[inputs.terminationClause]}</td></tr>
        <tr><td>Re-Rental Likelihood</td><td style={{ textAlign: 'right' }}>{likelihoodLabels[inputs.reRentalLikelihood]}</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Contractual Penalty</td><td style={{ textAlign: 'right' }}>{fmt(result.contractualPenaltyLow)} &ndash; {fmt(result.contractualPenaltyHigh)}</td></tr>
        <tr><td>Remaining Rent Exposure</td><td style={{ textAlign: 'right' }}>{fmt(result.remainingRentExposureLow)} &ndash; {fmt(result.remainingRentExposureHigh)}</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Total Lease Break Fee</td><td style={{ textAlign: 'right' }}>{fmt(result.totalFeeLow)} &ndash; {fmt(result.totalFeeHigh)}</td></tr>
        </tbody></table></div>);
}
