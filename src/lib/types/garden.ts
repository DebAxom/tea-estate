export interface GardenFact {
	label: string;
	value: string;
}

export interface GardenProduction {
	year: number;
	ownLeafKg?: number;
}

export interface Garden {
	slug: string;
	name: string;
	district: 'Golaghat' | 'Jorhat' | 'Sibsagar' | 'Charaideo';
	historicalDistrict: 'Golaghat' | 'Jorhat' | 'Sibsagar';
	postOffice?: string;
	hasFactory: boolean;
	factoryStatus?: 'operating' | 'upcoming';
	certifications?: string[];
	areaUnderTeaHa?: number;
	grossAreaHa?: number;
	description: string;
	highlights: string[];
	image?: { src: string; alt: string };
	facts: GardenFact[];
	productionHistory?: GardenProduction[];
	coordinates?: { lat: number; lng: number };
}
