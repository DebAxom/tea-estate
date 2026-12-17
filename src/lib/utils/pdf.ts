export const PDF_ORIGIN = 'https://barooahs.com';

/** Build an absolute, correctly encoded link to an existing PDF on barooahs.com. */
export function pdfUrl(path: string): string {
	return new URL(path.startsWith('/') ? path : `/${path}`, PDF_ORIGIN).href;
}
