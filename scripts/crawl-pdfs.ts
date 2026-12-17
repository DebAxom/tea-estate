/**
 * Crawl barooahs.com and collect every PDF it links to.
 *
 *   pnpm docs:crawl   → regenerate src/lib/data/documents.generated.json
 *   pnpm docs:check   → same crawl, then verify every URL and fail if the
 *                       committed registry is missing anything
 *
 * Requires: cheerio, tsx  (pnpm add -D cheerio tsx)
 * package.json scripts:
 *   "docs:crawl": "tsx scripts/crawl-pdfs.ts",
 *   "docs:check": "tsx scripts/crawl-pdfs.ts --check"
 *
 * PDFs are NOT downloaded or copied. We only record their absolute URLs.
 */
import * as cheerio from 'cheerio';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

const ORIGIN = 'https://barooahs.com';
const HOSTS = new Set(['barooahs.com', 'www.barooahs.com']);
const OUT = 'src/lib/data/documents.generated.json';
const SEEDS = ['/', '/sitemap.html'];
const DELAY_MS = 250; // be polite to a small corporate server
const CHECK = process.argv.includes('--check');

/** PDFs confirmed by hand. Reported even if the page structure changes. */
const KNOWN_PDFS = ['/MOA-and-AOA-B&A-Ltd.pdf', '/investors/general-shareholders-information.pdf', '/investors/governance.pdf', '/investors/B&A-Furnishing-PAN-KYC-and-Nomination-by-Shareholders-holding-Physical-shares.pdf', '/investors/B&A-Notice-for-mandatory-issuance-of-securities-in-demat-form-23.06.2022.pdf', '/investors/B&A-Dispute-resolution-mechanism-at-BSE.pdf', '/investors/Notice-to-Shareholder-100-days-campaign-Saksham-Niveshak.pdf', '/policies/policy-on-corporate-social-responsibility.pdf', '/policies/policy-on-prevention-of-sexual-harassment.pdf', '/policies/policy-on-related-party-transactions.pdf', '/policies/procedure-and-guidelines-governing-insider-trading.pdf', '/policies/remuneration-policy.pdf', '/policies/risk-management-policy.pdf', '/policies/vigil-mechanism.pdf', '/policies/policy-subsidiary.pdf', '/policies/policy-disclosure-material-events.pdf', '/policies/policy-preservation-documents.pdf', '/annualreturn/B&A MGT-7 25-26.pdf'];

interface Found {
	href: string; // absolute, encoded by URL()
	title: string;
	sourcePage: string; // path of the page it was found on
	sourceTitle: string;
}
interface Entry extends Found {
	status?: number;
	sizeBytes?: number;
	lastModified?: string;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Resolve a raw href against a page; return null if it leaves barooahs.com. */
function resolve(raw: string, base: string): URL | null {
	try {
		const u = new URL(raw.trim(), base);
		if (!HOSTS.has(u.hostname)) return null;
		u.protocol = 'https:';
		u.hostname = 'barooahs.com';
		u.hash = '';
		return u;
	} catch {
		return null;
	}
}

const isPdf = (u: URL) => u.pathname.toLowerCase().endsWith('.pdf');
const isPage = (u: URL) => {
	const p = u.pathname.toLowerCase();
	return !isPdf(u) && (p === '/' || p.endsWith('.html') || p.endsWith('.htm') || !/\.[a-z0-9]{2,5}$/.test(p));
};

async function getHtml(url: string): Promise<string | null> {
	const res = await fetch(url, { headers: { 'user-agent': 'barooahs-redesign-crawler' } });
	if (!res.ok || !(res.headers.get('content-type') ?? '').includes('html')) return null;
	return res.text();
}

async function crawl(): Promise<Map<string, Found>> {
	const queue = SEEDS.map((s) => new URL(s, ORIGIN).href);
	const seen = new Set<string>(queue);
	const pdfs = new Map<string, Found>();

	while (queue.length) {
		const pageUrl = queue.shift()!;
		await sleep(DELAY_MS);
		const html = await getHtml(pageUrl).catch(() => null);
		if (!html) {
			console.warn(`  skip (no html): ${pageUrl}`);
			continue;
		}
		const $ = cheerio.load(html);
		const sourcePage = new URL(pageUrl).pathname;
		const sourceTitle = $('title').text().trim();
		console.log(`page ${sourcePage}`);

		const add = (raw: string | undefined, text: string) => {
			if (!raw) return;
			const u = resolve(raw, pageUrl);
			if (!u) return;
			if (isPdf(u)) {
				if (!pdfs.has(u.href)) {
					pdfs.set(u.href, {
						href: u.href,
						title: text.replace(/\s+/g, ' ').trim(),
						sourcePage,
						sourceTitle
					});
				}
			} else if (isPage(u) && !seen.has(u.href)) {
				seen.add(u.href);
				queue.push(u.href);
			}
		};

		// Normal links, plus embeds and data attributes that menus sometimes use.
		$('a[href]').each((_, el) => add($(el).attr('href'), $(el).text() || $(el).attr('title') || ''));
		$('iframe[src], embed[src], object[data], [data-href], [data-url]').each((_, el) => add($(el).attr('src') ?? $(el).attr('data') ?? $(el).attr('data-href') ?? $(el).attr('data-url'), ''));

		// Last resort: .pdf paths inside inline scripts or onclick handlers.
		for (const m of html.matchAll(/["'(]([^"'()<>\s][^"'()<>]*\.pdf)["')]/gi)) add(m[1], '');
	}

	for (const p of KNOWN_PDFS) {
		const u = new URL(p, ORIGIN);
		if (!pdfs.has(u.href)) {
			pdfs.set(u.href, { href: u.href, title: '', sourcePage: '(known list)', sourceTitle: '' });
		}
	}
	return pdfs;
}

async function probe(entries: Found[]): Promise<Entry[]> {
	const out: Entry[] = [];
	for (const f of entries) {
		await sleep(DELAY_MS);
		try {
			const res = await fetch(f.href, { method: 'HEAD' });
			out.push({
				...f,
				status: res.status,
				sizeBytes: Number(res.headers.get('content-length')) || undefined,
				lastModified: res.headers.get('last-modified') ?? undefined
			});
		} catch {
			out.push({ ...f, status: 0 });
		}
	}
	return out;
}

async function main() {
	console.log(`Crawling ${ORIGIN} …`);
	const found = await crawl();
	const entries = (await probe([...found.values()])).sort((a, b) => a.href.localeCompare(b.href));

	const broken = entries.filter((e) => e.status !== 200);
	console.log(`\nFound ${entries.length} PDFs. Broken or unreachable: ${broken.length}`);
	for (const b of broken) console.log(`  ${b.status}  ${b.href}  (from ${b.sourcePage})`);

	if (CHECK) {
		let committed: { href: string }[] = [];
		try {
			committed = JSON.parse(await readFile(OUT, 'utf8')).documents;
		} catch {
			console.error(`Missing ${OUT}. Run: pnpm docs:crawl`);
			process.exit(1);
		}
		const have = new Set(committed.map((d) => d.href));
		const missing = entries.filter((e) => !have.has(e.href));
		for (const m of missing) console.error(`NOT IN REGISTRY: ${m.href}`);
		process.exit(missing.length || broken.length ? 1 : 0);
	}

	await mkdir(dirname(OUT), { recursive: true });
	await writeFile(OUT, JSON.stringify({ origin: ORIGIN, crawledAt: new Date().toISOString(), documents: entries }, null, 2));
	console.log(`Wrote ${OUT}`);
}

main().catch((e) => {
	console.error(e);
	process.exit(1);
});
