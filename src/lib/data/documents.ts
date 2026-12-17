import generated from './documents.generated.json';
import { DOCUMENT_OVERRIDES } from './documents.overrides';
import { pdfUrl } from '#lib/utils/pdf';
import type { CompanyDocument, CrawledDocument, DocumentCategory } from '#lib/types/document';

function inferCategoryAndSubGroup(doc: CrawledDocument): { category: DocumentCategory; subGroup: string } {
	switch (doc.sourcePage) {
		case '/financial-results.html':
			return { category: 'financials', subGroup: 'Quarterly & Annual Financial Results' };
		case '/annual-report.html':
			return { category: 'financials', subGroup: 'Annual Reports' };
		case '/annual-return.html':
		case '(known list)':
			return { category: 'financials', subGroup: 'Annual Returns (MGT-7)' };
		case '/annual-report-of-subsidiary-company.html':
			return { category: 'financials', subGroup: 'Subsidiary Annual Reports & Notices' };
		case '/shareholding-pattern.html':
			return { category: 'financials', subGroup: 'Shareholding Pattern' };
		case '/quarterly-report-on-corporate-governance.html':
			return { category: 'governance', subGroup: 'Quarterly Corporate Governance Reports' };
		case '/appointmment-letters-of-independent-directors.html':
			return { category: 'governance', subGroup: 'Independent Directors Appointment Letters' };
		case '/familiarization-programmee.html':
			return { category: 'governance', subGroup: 'Familiarisation Programme' };
		case '/report-of-the-scrutinizer.html':
			return { category: 'governance', subGroup: 'Scrutinizer & Voting Reports' };
		case '/unpaid-dividend-list.html':
			return { category: 'shareholder-services', subGroup: 'Unpaid Dividends & IEPF' };
		case '/notice.html':
			return { category: 'notices', subGroup: 'General Meeting Notices' };
		case '/corporate-announcements.html':
			return { category: 'notices', subGroup: 'Corporate Announcements' };
		case '/corporate-social-responsibility-programs.html':
			return { category: 'policies', subGroup: 'CSR Annual Action Plans & Programmes' };
		case '/': {
			const lower = doc.href.toLowerCase();
			if (lower.includes('/policies/')) return { category: 'policies', subGroup: 'Board & Statutory Policies' };
			if (lower.includes('moa-and-aoa') || lower.includes('articles-of-association')) {
				return { category: 'constitutional', subGroup: 'Memorandum & Articles of Association' };
			}
			if (lower.includes('governance')) return { category: 'governance', subGroup: 'Corporate Governance' };
			return { category: 'shareholder-services', subGroup: 'Shareholder Information & KYC' };
		}
		default:
			return { category: 'other', subGroup: 'Other Disclosures' };
	}
}

function inferFinancialYear(text: string): string | undefined {
	const rangeMatch = text.match(/(20\d{2})\s*[-–]\s*(20)?(\d{2})/);
	if (rangeMatch) {
		return `${rangeMatch[1]}-${rangeMatch[3]}`;
	}
	const yearMatch = text.match(/\b(20\d{2})\b/);
	if (yearMatch) {
		return yearMatch[1];
	}
	return undefined;
}

function fallbackTitleFromHref(href: string): string {
	const pathname = decodeURIComponent(new URL(href).pathname);
	const filename = pathname.split('/').pop() ?? pathname;
	return filename
		.replace(/\.pdf$/i, '')
		.replace(/[_-]+/g, ' ')
		.trim();
}

function makeId(href: string, index: number): string {
	const pathname = decodeURIComponent(new URL(href).pathname)
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
	return pathname ? `${pathname}-${index}` : `doc-${index}`;
}

const rawDocs = generated.documents as CrawledDocument[];

export const documents: CompanyDocument[] = rawDocs.map((raw, index) => {
	const canonicalHref = pdfUrl(new URL(raw.href).pathname);
	const override = DOCUMENT_OVERRIDES[raw.href] ?? DOCUMENT_OVERRIDES[canonicalHref];
	const inferred = inferCategoryAndSubGroup(raw);
	const title = override?.title?.trim() || raw.title.trim() || fallbackTitleFromHref(canonicalHref);
	const financialYear = override?.financialYear ?? inferFinancialYear(`${title} ${raw.href}`);

	return {
		id: makeId(canonicalHref, index),
		title,
		category: override?.category ?? inferred.category,
		subGroup: override?.subGroup ?? inferred.subGroup,
		href: canonicalHref,
		sourcePage: raw.sourcePage,
		sizeBytes: raw.sizeBytes,
		lastModified: raw.lastModified,
		financialYear,
		sortOrder: override?.sortOrder,
		hidden: override?.hidden ?? false
	};
});

export const documentsCrawledAt = generated.crawledAt;
