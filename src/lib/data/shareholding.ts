export interface ShareholdingRow {
	category: string;
	shareholders: number;
	sharesHeld: number;
	percentage: string;
	dematerialisedShares: number;
}

export const latestShareholdingSummary = {
	asOnDate: '31 March 2026',
	quarterLabel: 'Q4 FY 2025–26',
	scripCode: '508136',
	isin: 'INE489D01011',
	rows: [
		{
			category: 'Promoter & Promoter Group',
			shareholders: 11,
			sharesHeld: 1843473,
			percentage: '59.47%',
			dematerialisedShares: 1833819
		},
		{
			category: 'Public',
			shareholders: 2056,
			sharesHeld: 1256527,
			percentage: '40.53%',
			dematerialisedShares: 1200043
		}
	] satisfies ShareholdingRow[],
	total: {
		category: 'Total',
		shareholders: 2067,
		sharesHeld: 3100000,
		percentage: '100.00%',
		dematerialisedShares: 3033862
	} satisfies ShareholdingRow
};
