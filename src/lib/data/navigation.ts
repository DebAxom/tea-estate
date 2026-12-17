import type { FooterGroup, NavItem, UtilityLink } from '#lib/types/navigation';

export const utilityLinks: UtilityLink[] = [
	{ label: 'Investors', href: '/investors' },
	{ label: 'Trade enquiries', href: '/contact#trade-enquiry' },
	{ label: 'Search documents', href: '/investors#document-search' }
];

export const primaryNav: NavItem[] = [
	{
		label: 'Our teas',
		href: '/teas'
	},
	{
		label: 'Our gardens',
		href: '/gardens'
	},
	{
		label: 'Our story',
		href: '/about',
		children: [
			{ label: 'Company profile', href: '/about' },
			{ label: 'Founder — H. P. Barooah', href: '/about/founder' },
			{ label: 'Former Chairperson — Anuradha Farley', href: '/about/former-chairperson' },
			{ label: 'Board of directors', href: '/about/board' },
			{ label: 'Committees of the board', href: '/about/committees' },
			{ label: 'Group companies', href: '/about/group' }
		]
	},
	{
		label: 'Tea & wellness',
		href: '/tea',
		children: [
			{ label: 'How tea is made', href: '/tea/how-tea-is-made' },
			{ label: 'How to brew', href: '/tea/brew' },
			{ label: 'Tea & health', href: '/tea/health' },
			{ label: 'Recipes', href: '/tea/recipes' }
		]
	},
	{
		label: 'Community',
		href: '/community'
	},
	{
		label: 'Contact',
		href: '/contact'
	}
];

export const footerGroups: FooterGroup[] = [
	{
		title: 'Tea & Gardens',
		links: [
			{ label: 'Our teas', href: '/teas' },
			{ label: 'Our gardens', href: '/gardens' },
			{ label: 'How tea is made', href: '/tea/how-tea-is-made' },
			{ label: 'How to brew', href: '/tea/brew' },
			{ label: 'Tea & health', href: '/tea/health' },
			{ label: 'Recipes', href: '/tea/recipes' }
		]
	},
	{
		title: 'Company',
		links: [
			{ label: 'Company profile', href: '/about' },
			{ label: 'Founder', href: '/about/founder' },
			{ label: 'Former chairperson', href: '/about/former-chairperson' },
			{ label: 'Board of directors', href: '/about/board' },
			{ label: 'Committees', href: '/about/committees' },
			{ label: 'Group companies', href: '/about/group' },
			{ label: 'Community & CSR', href: '/community' }
		]
	},
	{
		title: 'Investors & Policies',
		links: [
			{ label: 'Investor hub', href: '/investors' },
			{ label: 'Financial results', href: '/investors/financials/results' },
			{ label: 'Annual reports', href: '/investors/financials/annual-report' },
			{ label: 'Corporate governance', href: '/investors/governance/quarterly-report' },
			{ label: 'Policies', href: '/policies' },
			{ label: 'Shareholder contacts', href: '/investors/shareholder-services/contacts' },
			{ label: 'Notices & announcements', href: '/investors/announcements' }
		]
	},
	{
		title: 'Connect',
		links: [
			{ label: 'Contact us', href: '/contact' },
			{ label: 'Trade enquiries', href: '/contact#trade-enquiry' },
			{ label: 'Sitemap', href: '/sitemap' }
		]
	}
];
