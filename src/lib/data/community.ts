import { pdfUrl } from '#lib/utils/pdf';

export interface CommunityPillar {
	slug: string;
	title: string;
	summary: string;
	detail: string;
	href: string;
	linkLabel: string;
	external?: boolean;
}

export const communityPillars: CommunityPillar[] = [
	{
		slug: 'garden-workforce-welfare',
		title: 'Workforce health, safety and living standards',
		summary: 'Around 4,000 people work across B & A Limited’s eight gardens, processing centres and offices, supported by continuous investment in workplace safety, training and incentives.',
		detail: 'Continuing the precedent set by founder Hemendra Prasad Barooah, the company maintains active policies on health, safety, workforce training and garden community support.',
		href: '/community',
		linkLabel: 'See community programmes'
	},
	{
		slug: 'certified-tea-processing',
		title: 'Trustea-verified and food-safe gardens',
		summary: 'Our operating factories at Gatoonga, Mokrung and Salkathoni are verified under Trustea alongside ISO 22000:2018 and FSSAI certification.',
		detail: 'Independent certification audits trace green leaf from garden to factory, upholding hygienic processing and sustainable estate practices.',
		href: '/gardens',
		linkLabel: 'Explore our certified gardens'
	},
	{
		slug: 'annual-csr-programmes',
		title: 'Documented annual CSR action plans',
		summary: 'Every year’s Corporate Social Responsibility programmes and board CSR policy are published transparently for shareholders and local communities.',
		detail: 'Statutory CSR programme reports covering FY 2020–21 through FY 2023–24 and the Board CSR Policy are linked directly for public inspection.',
		href: pdfUrl('/policies/policy-on-corporate-social-responsibility.pdf'),
		linkLabel: 'Read the CSR Policy (PDF)',
		external: true
	}
];
