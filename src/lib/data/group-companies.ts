export interface GroupCompany {
	slug: string;
	name: string;
	relationship: 'Subsidiary' | 'Group company';
	sector: string;
	founded?: number;
	location: string;
	summary: string;
	website?: string;
}

export const groupCompanies: GroupCompany[] = [
	{
		slug: 'ba-packaging-india',
		name: 'B & A Packaging India Ltd.',
		relationship: 'Subsidiary',
		sector: 'Industrial paper sacks & flexible laminates',
		founded: 1986,
		location: 'Plant in Balasore, Odisha · Corporate office in Kolkata',
		summary: 'Promoted by Late Hemendra Prasad Barooah in 1986 in collaboration with Korsnas Paper Sacks Ltd., UK. Listed on the BSE and manufactures paper sacks under the “Baggage” brand alongside flexible laminates for tea producers and industrial customers.',
		website: 'https://www.bampl.com'
	},
	{
		slug: 'assam-tea-brokers',
		name: 'Assam Tea Brokers Pvt. Ltd.',
		relationship: 'Group company',
		sector: 'Tea broking & auction advisory',
		founded: 1970,
		location: 'Guwahati & Kolkata',
		summary: 'Incorporated in April 1970 alongside the birth of the Guwahati Tea Auction Centre (GTAC), where it hammered the very first lot of tea. Opened its Kolkata unit in 2006.',
		website: 'https://www.assamteabrokers.com'
	},
	{
		slug: 'heritage-north-east',
		name: 'Heritage North East Pvt. Ltd.',
		relationship: 'Group company',
		sector: 'Heritage tea-estate hospitality',
		founded: 1999,
		location: 'Jorhat, Assam',
		summary: 'Operates three restored heritage tea bungalows around Jorhat—Burra Sahib’s Bungalow, Banyan Grove and Thengal Manor—giving visitors direct access to plantation life and tea factory tours.',
		website: 'https://heritagenortheast.com/'
	},
	{
		slug: 'kaziranga-golf-resort',
		name: 'Kaziranga Golf Club Pvt. Ltd.',
		relationship: 'Group company',
		sector: 'Leisure & golf resort',
		founded: 2009,
		location: 'Sangsua Tea Estate, Jorhat, Assam',
		summary: 'Houses the Kaziranga Golf Resort—an 18-hole championship golf course spread across 150 acres inside Sangsua Tea Estate with 14 colonial-style cottages, clubhouse, conference hall and spa.',
		website: 'https://kazirangagolfresort.in/'
	}
];
