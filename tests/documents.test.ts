import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import generated from '../src/lib/data/documents.generated.json';
import { documents } from '../src/lib/data/documents';
import { filterDocuments, groupBySubGroup, visibleDocuments } from '../src/lib/utils/documents';
import { PDF_ORIGIN, pdfUrl } from '../src/lib/utils/pdf';

describe('pdfUrl', () => {
	it('always returns https://barooahs.com origin', () => {
		expect(pdfUrl('/MOA-and-AOA-B&A-Ltd.pdf')).toBe('https://barooahs.com/MOA-and-AOA-B&A-Ltd.pdf');
		expect(pdfUrl('policies/vigil-mechanism.pdf').startsWith(PDF_ORIGIN)).toBe(true);
	});

	it('encodes spaces as %20 while preserving & and mixed case', () => {
		const url = pdfUrl('/annualreturn/B&A MGT-7 25-26.pdf');
		expect(url).toBe('https://barooahs.com/annualreturn/B&A%20MGT-7%2025-26.pdf');
		expect(url).toContain('&');
	});
});

describe('documents registry', () => {
	it('every CompanyDocument has a unique id, valid barooahs.com .pdf href, and non-empty title', () => {
		expect(documents.length).toBeGreaterThan(0);
		const ids = new Set<string>();
		for (const doc of documents) {
			expect(ids.has(doc.id)).toBe(false);
			ids.add(doc.id);
			expect(doc.href.startsWith('https://barooahs.com/')).toBe(true);
			expect(doc.href.toLowerCase().endsWith('.pdf')).toBe(true);
			expect(doc.title.trim().length).toBeGreaterThan(0);
		}
	});

	it('includes every crawled PDF from documents.generated.json without orphans', () => {
		const registryHrefs = new Set(visibleDocuments(documents).map((d) => d.href));
		for (const raw of generated.documents) {
			expect(registryHrefs.has(raw.href)).toBe(true);
		}
		expect(registryHrefs.size).toBe(generated.documents.length);
	});

	it('renders every crawled PDF on the built /investors page when build output exists', () => {
		const investorsHtmlPath = resolve(process.cwd(), 'build/investors.html');
		if (!existsSync(investorsHtmlPath)) return;
		const html = readFileSync(investorsHtmlPath, 'utf8');
		for (const doc of visibleDocuments(documents)) {
			const encoded = doc.href.replace(/&/g, '&amp;');
			expect(html.includes(doc.href) || html.includes(encoded)).toBe(true);
		}
	});

	it('supports filtering and subgrouping', () => {
		const policies = filterDocuments(documents, { category: 'policies' });
		expect(policies.length).toBeGreaterThanOrEqual(10);
		const groups = groupBySubGroup(policies);
		expect(groups.length).toBeGreaterThanOrEqual(1);
	});
});
