export interface ProcessStage {
	step: number;
	slug: string;
	title: string;
	duration?: string;
	summary: string;
	detail: string;
}

export const gardenToCupStages: ProcessStage[] = [
	{
		step: 1,
		slug: 'plucking',
		title: 'Plucking in the gardens',
		summary: 'Fresh green tea leaves are hand-plucked across our eight Assam estates and carried directly to the factory.',
		detail: 'Carefully plucked green leaf is moved in company transport without delay so moisture and freshness are preserved before reaching the withering troughs.'
	},
	{
		step: 2,
		slug: 'withering',
		title: 'Withering',
		duration: '14–16 hours',
		summary: 'Moisture is reduced by 28%–32% on withering troughs until the leaf becomes limp and ready to roll.',
		detail: 'Green leaves are spread evenly across withering troughs while controlled fans circulate warm and cool air for 14 to 16 hours, achieving both chemical and physical wither.'
	},
	{
		step: 3,
		slug: 'ctc-processing',
		title: 'CTC rolling',
		duration: '5–7 minutes',
		summary: 'Withered leaf is rotorvaned and passed through Crush, Tear, Curl rollers into fine, even granules.',
		detail: 'Preconditioned in a rotorvane and passed through CTC rollers for 5 to 7 minutes, the leaf cells are ruptured into dense granules that brew quickly with rich colour and strength.'
	},
	{
		step: 4,
		slug: 'fermenting',
		title: 'Fermentation (oxidation)',
		duration: '70–120 minutes',
		summary: 'The crushed leaf oxidises until its colour turns coppery red and its characteristic Assam aroma develops.',
		detail: 'Spread in controlled conditions for 70 to 120 minutes, the leaf undergoes natural oxidation—monitored by colour and nose—turning from green to deep rust-copper.'
	},
	{
		step: 5,
		slug: 'drying',
		title: 'Drying',
		duration: '22–25 minutes',
		summary: 'Vibro Fluidised Bed Dryers halt oxidation and lock in natural bloom, liquor and taste.',
		detail: 'Fed steadily into temperature-controlled VFBD dryers for 22 to 25 minutes, moisture is displaced evenly while preserving the bright liquor and aroma of Assam CTC.'
	},
	{
		step: 6,
		slug: 'sorting',
		title: 'Sorting & grading',
		summary: 'Dried black tea passes through fibre extractors and graded meshes into primary and secondary grades.',
		detail: 'Excess fibre is removed and mesh sorters separate clean primary and secondary grades, which are bulked uniformly in climate-controlled bins.'
	},
	{
		step: 7,
		slug: 'packing-tasting',
		title: 'Packing & tasting',
		summary: 'Each lot receives a traceable invoice number and is tasted by our Kolkata tea tasters before despatch.',
		detail: 'Tea is measured into Kraft paper sacks or retail Gatoonga packs, assigned a unique traceable Invoice Number (10 to 100 sacks), and sampled by professional tasters at Kolkata.'
	}
];

export const teaGlossary: { term: string; definition: string }[] = [
	{
		term: 'CTC (Crush, Tear, Curl)',
		definition: 'A method of processing black tea where withered leaves are passed through cylindrical rollers with sharp teeth that crush, tear and curl the leaf into small, hard granules that brew fast and strong.'
	},
	{
		term: 'Withering',
		definition: 'The first factory step after plucking: fresh leaf is spread on troughs with airflow for 14–16 hours to reduce moisture by 28%–32% and soften the leaf.'
	},
	{
		term: 'Fermentation (Oxidation)',
		definition: 'The stage after CTC rolling where tea enzymes react with oxygen, shifting the leaf from green to coppery red and developing the brisk Assam flavour.'
	},
	{
		term: 'VFBD (Vibro Fluidised Bed Dryer)',
		definition: 'A modern heated-air dryer that keeps tea granules suspended cleanly during drying, protecting bloom and liquor.'
	},
	{
		term: 'Flush',
		definition: 'A seasonal harvest cycle of new shoots in Assam tea gardens—notably the bright early First Flush and the malty, full-bodied Second Flush.'
	},
	{
		term: 'Invoice',
		definition: 'A traceable factory lot of sorted tea of a single grade (typically 10 to 100 sacks) carrying a unique identification number from factory to buyer.'
	}
];
