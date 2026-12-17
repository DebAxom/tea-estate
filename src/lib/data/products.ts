import type { Tea } from '#lib/types/product';

/**
 * Tea offerings documented on barooahs.com:
 * 1. Packaged retail CTC tea launched under the 'Gatoonga' brand (31 March 2024, Assam retail).
 * 2. Estate-level black CTC teas manufactured at the three operating factories for auction and bulk trade.
 */
export const teas: Tea[] = [
	{
		slug: 'gatoonga-packaged-ctc',
		name: 'Gatoonga Packaged Assam CTC',
		subtitle: 'Single-origin, non-blended garden-fresh black tea',
		// TODO: confirm with client — specific retail pack sizes and CTC grade breakdown
		grade: undefined,
		tags: ['morning', 'milk-tea', 'gift'],
		gardens: ['gatoonga'],
		tastingNotes: 'Brisk, full-bodied Assam liquor with bright copper colour and a malty finish suited to milk or black.',
		description: 'Launched on 31 March 2024 in Assam, Gatoonga brings B & A Limited’s top-ranked estate tea directly to households in non-blended, garden-fresh packs. Gatoonga Tea Estate has ranked No. 1 in the all-India auction batting order for CTC tea prices for three consecutive years.',
		brewing: {
			tempC: 100,
			minutes: 3,
			dose: '1 tsp (approx. 2.5 g) per 250 ml cup',
			note: 'Steep 3 minutes for hot black tea or milk tea; simmer briefly with milk and spices for masala chai.'
		},
		availability: 'retail',
		packNote: 'Available in Assam retail markets with phased expansion across India.'
	},
	{
		slug: 'gatoonga-estate-ctc',
		name: 'Gatoonga Estate CTC (Bulk & Auction)',
		subtitle: 'Flagship Jorhat processing centre — primary and secondary CTC grades',
		// TODO: confirm with client — exact grade codes offered (e.g. BP, BOP, PF, PD, D)
		grade: undefined,
		tags: ['morning', 'milk-tea'],
		gardens: ['gatoonga', 'samaguri', 'kuhum'],
		tastingNotes: 'Rich, brisk liquor with strong body and clean bloom, prized at Indian public tea auctions.',
		description: 'Processed at Gatoonga Tea Estate’s ISO 22000:2018, FSSAI and Trustea-verified factory using Vibro Fluidised Bed Dryers (VFBD). Packed in traceable Kraft paper sack invoices and tasted by our Kolkata tea tasters before despatch.',
		brewing: {
			tempC: 100,
			minutes: 3,
			dose: '1 tsp per 250 ml cup',
			note: 'Designed for fast extraction and steady strength in milk tea and morning brews.'
		},
		availability: 'trade',
		packNote: 'Supplied in bulk Kraft paper sack invoices (10–100 sacks per invoice) via auctions and trade enquiries.'
	},
	{
		slug: 'mokrung-estate-ctc',
		name: 'Mokrung Estate CTC (Bulk & Auction)',
		subtitle: 'Golaghat processing centre — South Bank Assam black tea',
		// TODO: confirm with client — exact grade codes offered
		grade: undefined,
		tags: ['morning', 'milk-tea', 'iced'],
		gardens: ['mokrung', 'moheema'],
		tastingNotes: 'Bright coppery infusion with briskness and sturdy flavour that holds up over ice or with milk.',
		description: 'Manufactured at Mokrung Tea Estate in Golaghat district from own-estate leaf and neighbouring gardens. Certified under ISO 22000:2018, FSSAI and Trustea.',
		brewing: {
			tempC: 100,
			minutes: 4,
			dose: '1 tsp per 250 ml (stronger for iced tea)',
			note: 'Steep 5 minutes and pour over ice with lemon and sugar syrup for clean, brisk iced tea.'
		},
		availability: 'trade',
		packNote: 'Supplied in traceable bulk invoices through auctions and domestic trade channels.'
	},
	{
		slug: 'salkathoni-estate-ctc',
		name: 'Salkathoni Estate CTC (Bulk & Auction)',
		subtitle: 'Charaideo (Sibsagar) processing centre — eastern South Bank CTC',
		// TODO: confirm with client — exact grade codes offered
		grade: undefined,
		tags: ['morning', 'milk-tea'],
		gardens: ['salkathoni', 'barasali'],
		tastingNotes: 'Robust, rounded Assam cup with deep amber-red liquor and lively aroma.',
		description: 'Produced at our easternmost factory in Salkathoni Tea Estate, processing leaf from Salkathoni and our historic 1915 founding garden, Barasali.',
		brewing: {
			tempC: 100,
			minutes: 3,
			dose: '1 tsp per 250 ml cup',
			note: 'Pairs naturally with milk and sugar for an everyday morning cup.'
		},
		availability: 'trade',
		packNote: 'Supplied in bulk Kraft paper sack invoices with unique invoice traceability.'
	}
];

export const needFilters: { key: Tea['tags'][number]; label: string; description: string }[] = [
	{
		key: 'morning',
		label: 'Strong morning cup',
		description: 'Brisk, full-bodied Assam CTC brewed hot for an immediate wake-up.'
	},
	{
		key: 'milk-tea',
		label: 'Milk tea and chai',
		description: 'Hard CTC granules crafted to cut cleanly through milk and spices.'
	},
	{
		key: 'iced',
		label: 'Iced tea',
		description: 'Deep, bright liquor brewed strong and poured fresh over ice and lemon.'
	},
	{
		key: 'gift',
		label: 'Packaged & gifting',
		description: 'Single-origin Gatoonga retail packs straight from our flagship Jorhat estate.'
	}
];
