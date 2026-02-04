export interface LeaseBreakFeeInput {
    monthlyRent: number;
    monthsRemaining: number;
    terminationClause: 'flat_fee' | 'months_rent' | 'remaining_rent' | 'none';
    reRentalLikelihood: 'high' | 'medium' | 'low';
}

export interface LeaseBreakFeeResult {
    totalFeeLow: number;
    totalFeeHigh: number;
    remainingRentExposureLow: number;
    remainingRentExposureHigh: number;
    contractualPenaltyLow: number;
    contractualPenaltyHigh: number;
    avgTotalFee: number;
}

export function calculateLeaseBreakFee(input: LeaseBreakFeeInput): LeaseBreakFeeResult {
    const rent = Math.max(0, input.monthlyRent);
    const months = Math.max(1, Math.min(36, input.monthsRemaining));

    // Contractual penalty ranges by termination clause type
    const penaltyRanges = {
        flat_fee: { lowMultiplier: 1, highMultiplier: 2, basis: 'rent' },
        months_rent: { lowMultiplier: 1, highMultiplier: 3, basis: 'rent' },
        remaining_rent: { lowMultiplier: 0.5, highMultiplier: 1.0, basis: 'remaining' },
        none: { lowMultiplier: 0, highMultiplier: 0, basis: 'none' },
    } as const;

    // Re-rental likelihood affects how many months of vacancy the landlord may charge
    const vacancyMonths = {
        high: { low: 1, high: 2 },
        medium: { low: 2, high: 4 },
        low: { low: 3, high: 6 },
    } as const;

    const clause = penaltyRanges[input.terminationClause];
    const vacancy = vacancyMonths[input.reRentalLikelihood];

    // Calculate contractual penalty
    let contractualPenaltyLow: number;
    let contractualPenaltyHigh: number;

    if (clause.basis === 'rent') {
        contractualPenaltyLow = Math.round(rent * clause.lowMultiplier);
        contractualPenaltyHigh = Math.round(rent * clause.highMultiplier);
    } else if (clause.basis === 'remaining') {
        const totalRemaining = rent * months;
        contractualPenaltyLow = Math.round(totalRemaining * clause.lowMultiplier);
        contractualPenaltyHigh = Math.round(totalRemaining * clause.highMultiplier);
    } else {
        contractualPenaltyLow = 0;
        contractualPenaltyHigh = 0;
    }

    // Calculate remaining rent exposure based on vacancy likelihood
    // Capped to actual months remaining on the lease
    const exposureMonthsLow = Math.min(vacancy.low, months);
    const exposureMonthsHigh = Math.min(vacancy.high, months);
    const remainingRentExposureLow = Math.round(rent * exposureMonthsLow);
    const remainingRentExposureHigh = Math.round(rent * exposureMonthsHigh);

    // Total fee combines contractual penalty + remaining rent exposure
    // When there is a contractual penalty, remaining rent exposure may overlap,
    // so we take the greater of penalty or exposure for the low end,
    // and sum them for a worst-case high end
    let totalFeeLow: number;
    let totalFeeHigh: number;

    if (input.terminationClause === 'remaining_rent') {
        // For remaining-rent clauses, the penalty already covers rent exposure
        totalFeeLow = contractualPenaltyLow;
        totalFeeHigh = contractualPenaltyHigh;
    } else if (input.terminationClause === 'none') {
        // No clause means landlord may pursue rent for vacant months
        totalFeeLow = remainingRentExposureLow;
        totalFeeHigh = remainingRentExposureHigh;
    } else {
        // Flat fee or months-rent clause plus potential vacancy exposure
        totalFeeLow = contractualPenaltyLow + remainingRentExposureLow;
        totalFeeHigh = contractualPenaltyHigh + remainingRentExposureHigh;
    }

    const avgTotalFee = Math.round((totalFeeLow + totalFeeHigh) / 2);

    return {
        totalFeeLow,
        totalFeeHigh,
        remainingRentExposureLow,
        remainingRentExposureHigh,
        contractualPenaltyLow,
        contractualPenaltyHigh,
        avgTotalFee,
    };
}
