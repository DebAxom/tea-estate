import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { LEGACY_REDIRECTS, resolveLegacyRedirect } from '../src/lib/utils/legacy-redirects';
import { formatBytes } from '../src/lib/utils/format';

describe('legacy HTML redirects', () => {
	it('maps legacy .html pages to clean routes', () => {
		expect(resolveLegacyRedirect('/about-us.html')).toBe('/about');
		expect(resolveLegacyRedirect('/appointmment-letters-of-independent-directors.html')).toBe('/investors/governance/independent-directors');
		expect(resolveLegacyRedirect('/familiarization-programmee.html')).toBe('/investors/governance/familiarisation');
	});

	it('never redirects PDF paths', () => {
		for (const key of Object.keys(LEGACY_REDIRECTS)) {
			expect(key.toLowerCase().endsWith('.pdf')).toBe(false);
		}
		expect(resolveLegacyRedirect('/MOA-and-AOA-B&A-Ltd.pdf')).toBeUndefined();
	});

	it('every redirect target exists in static build output when build exists', () => {
		const buildDir = resolve(process.cwd(), 'build');
		if (!existsSync(buildDir)) return;
		for (const target of Object.values(LEGACY_REDIRECTS)) {
			const filePath = target === '/' ? resolve(buildDir, 'index.html') : resolve(buildDir, `${target.slice(1)}.html`);
			expect(existsSync(filePath)).toBe(true);
		}
	});
});

describe('formatBytes', () => {
	it('formats byte counts cleanly', () => {
		expect(formatBytes(undefined)).toBe('');
		expect(formatBytes(512)).toBe('512 B');
		expect(formatBytes(2048)).toBe('2 KB');
		expect(formatBytes(3_250_585)).toBe('3.1 MB');
	});
});
