/** Permanent 301 redirects from legacy .html pages to clean routes. PDFs are never redirected. */
export const LEGACY_REDIRECTS: Record<string, string> = {
	'/index.html': '/',
	'/about-us.html': '/about',
	'/founder-profile.html': '/about/founder',
	'/our-former-chairperson-profile.html': '/about/former-chairperson',
	'/board-director.html': '/about/board',
	'/committees-of-the-board.html': '/about/committees',
	'/subsidiary-companies.html': '/about/group',
	'/our-tea-estates.html': '/gardens',
	'/products.html': '/teas',
	'/tea-health.html': '/tea/health',
	'/tea-recipes.html': '/tea/recipes',
	'/corporate-social-responsibility-programs.html': '/community',
	'/contact-us.html': '/contact',
	'/financial-results.html': '/investors/financials/results',
	'/shareholding-pattern.html': '/investors/financials/shareholding',
	'/4th-quarter-shareholding-pattern-as-on-31st-march-2026.html': '/investors/financials/shareholding',
	'/annual-report.html': '/investors/financials/annual-report',
	'/annual-return.html': '/investors/financials/annual-return',
	'/annual-report-of-subsidiary-company.html': '/investors/financials/subsidiary-reports',
	'/investor-contacts.html': '/investors/shareholder-services/contacts',
	'/unpaid-dividend-list.html': '/investors/shareholder-services/unpaid-dividend',
	'/quarterly-report-on-corporate-governance.html': '/investors/governance/quarterly-report',
	'/appointmment-letters-of-independent-directors.html': '/investors/governance/independent-directors',
	'/familiarization-programmee.html': '/investors/governance/familiarisation',
	'/report-of-the-scrutinizer.html': '/investors/governance/scrutinizer',
	'/notice.html': '/investors/notices',
	'/corporate-announcements.html': '/investors/announcements',
	'/sitemap.html': '/sitemap'
};

export function resolveLegacyRedirect(pathname: string): string | undefined {
	return LEGACY_REDIRECTS[pathname];
}
