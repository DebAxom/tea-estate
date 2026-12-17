import { pdfUrl } from '#lib/utils/pdf';

export interface NewsItem {
	slug: string;
	date: string;
	category: 'Estates' | 'Consumer' | 'Community';
	title: string;
	summary: string;
	href: string;
	external?: boolean;
}

export const newsItems: NewsItem[] = [
	{
		slug: 'gatoonga-packaged-retail-foray',
		date: 'March 2024',
		category: 'Consumer',
		title: 'Launch of Gatoonga packaged single-origin Assam CTC tea',
		summary: 'B & A Limited entered the packaged retail market on 31 March 2024 under the Gatoonga brand—bringing non-blended, garden-fresh tea from its top-ranked Jorhat estate directly to Assam households.',
		href: '/teas/gatoonga-packaged-ctc'
	},
	{
		slug: 'moheema-tea-estate-acquisition',
		date: 'January 2024',
		category: 'Estates',
		title: 'Acquisition of historic 150-year-old Moheema Tea Estate in Golaghat',
		summary: 'On 25 January 2024, B & A Limited expanded to eight gardens with the acquisition of Moheema Tea Estate (306.14 ha under tea), planted with TV1, TV23, TV17 and TS520 cultivars.',
		href: '/gardens/moheema'
	},
	{
		slug: 'sangsua-modern-processing-centre',
		date: 'Ongoing',
		category: 'Estates',
		title: 'New tea processing centre under development at Sangsua Tea Estate',
		summary: 'Alongside its three operating ISO 22000:2018, FSSAI and Trustea-verified factories at Gatoonga, Mokrung and Salkathoni, the company is developing a new processing unit at Sangsua.',
		href: '/gardens/sangsua'
	},
	{
		slug: 'csr-programmes-2023-24',
		date: 'FY 2023–24',
		category: 'Community',
		title: 'Corporate Social Responsibility Programmes 2023–24 published',
		summary: 'Annual review of community welfare, garden workforce health, safety and local development initiatives carried out around our Assam estates.',
		href: pdfUrl('/policies/B&A_CSR Programs_2023-24.pdf'),
		external: true
	}
];
