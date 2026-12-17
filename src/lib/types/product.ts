export type TeaNeedTag = 'morning' | 'milk-tea' | 'iced' | 'gift';

export interface Tea {
	slug: string;
	name: string;
	subtitle: string;
	grade?: string;
	tags: TeaNeedTag[];
	gardens: string[];
	tastingNotes: string;
	description: string;
	brewing: {
		tempC: number;
		minutes: number;
		dose: string;
		note?: string;
	};
	image?: { src: string; alt: string };
	availability: 'retail' | 'trade' | 'enquire';
	packNote?: string;
}
