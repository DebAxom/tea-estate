import { company } from '#lib/data/company';
import { gardens } from '#lib/data/gardens';
import { footerGroups, primaryNav } from '#lib/data/navigation';
import { teas } from '#lib/data/products';
import { recipes } from '#lib/data/recipes';

export const prerender = true;

function collectRoutes(): string[] {
	const paths = new Set<string>(['/', '/sitemap']);

	for (const item of primaryNav) {
		paths.add(item.href);
		for (const child of item.children ?? []) {
			paths.add(child.href);
		}
	}

	for (const group of footerGroups) {
		for (const link of group.links) {
			paths.add(link.href.split('#')[0]);
		}
	}

	for (const garden of gardens) {
		paths.add(`/gardens/${garden.slug}`);
	}

	for (const tea of teas) {
		paths.add(`/teas/${tea.slug}`);
	}

	for (const recipe of recipes) {
		paths.add(`/tea/recipes#${recipe.slug}`.split('#')[0]);
	}

	// Additional investor sub-routes
	paths.add('/investors/financials/annual-return');
	paths.add('/investors/financials/shareholding');
	paths.add('/investors/financials/subsidiary-reports');
	paths.add('/investors/governance/independent-directors');
	paths.add('/investors/governance/familiarisation');
	paths.add('/investors/governance/scrutinizer');
	paths.add('/investors/shareholder-services/unpaid-dividend');
	paths.add('/investors/notices');

	return [...paths].sort();
}

export function GET() {
	const urls = collectRoutes();
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
	.map(
		(path) => `  <url>
    <loc>${new URL(path, company.website).href}</loc>
  </url>`
	)
	.join('\n')}
</urlset>
`;

	return new Response(body, {
		headers: {
			'content-type': 'application/xml; charset=utf-8'
		}
	});
}
