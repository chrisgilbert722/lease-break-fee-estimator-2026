import { LeaseBreakFeeInput } from '../logic/leaseBreakFeeCalculations';
interface Props { inputs: LeaseBreakFeeInput; setInputs: (v: LeaseBreakFeeInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const u = (field: string, value: string) => setInputs({ ...inputs, [field]: ['monthlyRent', 'monthsRemaining'].includes(field) ? Number(value) : value });
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Adjust Your Estimate</h2>
        <div className="input-grid">
            <div className="input-group"><label>Monthly Rent ($)</label><input type="number" min="0" max="20000" value={inputs.monthlyRent} onChange={e => u('monthlyRent', e.target.value)} /></div>
            <div className="input-group"><label>Months Remaining on Lease</label><input type="number" min="1" max="36" value={inputs.monthsRemaining} onChange={e => u('monthsRemaining', e.target.value)} /></div>
            <div className="input-group"><label>Termination Clause</label><select value={inputs.terminationClause} onChange={e => u('terminationClause', e.target.value)}><option value="flat_fee">Flat Fee (e.g., 1-2 months rent)</option><option value="months_rent">Months of Rent Penalty</option><option value="remaining_rent">Remaining Rent Obligation</option><option value="none">No Early Termination Clause</option></select></div>
            <div className="input-group"><label>Re-Rental Likelihood</label><select value={inputs.reRentalLikelihood} onChange={e => u('reRentalLikelihood', e.target.value)}><option value="high">High (strong market)</option><option value="medium">Medium (average market)</option><option value="low">Low (weak market)</option></select></div>
        </div></div>);
}
