import type { Handle } from '@sveltejs/kit/hooks';
import { resolveLegacyRedirect } from '#lib/utils/legacy-redirects';

export const handle: Handle = async ({ event, resolve }) => {
	const pathname = event.url.pathname;

	// Never redirect or proxy PDFs; serve them directly from barooahs.com.
	if (!pathname.toLowerCase().endsWith('.pdf')) {
		const target = resolveLegacyRedirect(pathname);
		if (target) {
			return new Response(null, {
				status: 301,
				headers: {
					location: target
				}
			});
		}
	}

	const response = await resolve(event);
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	return response;
};
