import type { CompanyDocument, DocumentCategory } from '#lib/types/document';

export interface DocumentSubGroup {
	name: string;
	items: CompanyDocument[];
}

export function visibleDocuments(docs: CompanyDocument[]): CompanyDocument[] {
	return docs.filter((doc) => !doc.hidden);
}

export function filterDocuments(
	docs: CompanyDocument[],
	options: {
		query?: string;
		category?: DocumentCategory | 'all';
		subGroup?: string;
		financialYear?: string;
	}
): CompanyDocument[] {
	const q = options.query?.trim().toLowerCase() ?? '';
	return visibleDocuments(docs).filter((doc) => {
		if (options.category && options.category !== 'all' && doc.category !== options.category) return false;
		if (options.subGroup && doc.subGroup !== options.subGroup) return false;
		if (options.financialYear && options.financialYear !== 'all' && doc.financialYear !== options.financialYear) return false;
		if (q) {
			const haystack = `${doc.title} ${doc.subGroup ?? ''} ${doc.financialYear ?? ''} ${doc.href}`.toLowerCase();
			if (!haystack.includes(q)) return false;
		}
		return true;
	});
}

function yearScore(doc: CompanyDocument): number {
	if (!doc.financialYear) return 0;
	const match = doc.financialYear.match(/(\d{4})/);
	return match ? Number(match[1]) : 0;
}

export function sortDocuments(docs: CompanyDocument[]): CompanyDocument[] {
	return [...docs].sort((a, b) => {
		if (a.sortOrder !== undefined && b.sortOrder !== undefined && a.sortOrder !== b.sortOrder) {
			return a.sortOrder - b.sortOrder;
		}
		if (a.sortOrder !== undefined && b.sortOrder === undefined) return -1;
		if (a.sortOrder === undefined && b.sortOrder !== undefined) return 1;

		const yearDiff = yearScore(b) - yearScore(a);
		if (yearDiff !== 0) return yearDiff;

		const modA = a.lastModified ? Date.parse(a.lastModified) : 0;
		const modB = b.lastModified ? Date.parse(b.lastModified) : 0;
		if (!Number.isNaN(modA) && !Number.isNaN(modB) && modA !== modB) {
			return modB - modA;
		}
		return a.title.localeCompare(b.title);
	});
}

export function groupBySubGroup(docs: CompanyDocument[]): DocumentSubGroup[] {
	const map = new Map<string, CompanyDocument[]>();
	for (const doc of docs) {
		const key = doc.subGroup ?? 'General';
		const list = map.get(key) ?? [];
		list.push(doc);
		map.set(key, list);
	}
	return [...map.entries()].map(([name, items]) => ({
		name,
		items: sortDocuments(items)
	}));
}

export function extractFinancialYears(docs: CompanyDocument[]): string[] {
	const years = new Set<string>();
	for (const doc of docs) {
		if (doc.financialYear) years.add(doc.financialYear);
	}
	return [...years].sort((a, b) => b.localeCompare(a));
}
