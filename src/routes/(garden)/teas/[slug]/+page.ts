import { error } from '@sveltejs/kit';
import { teas } from '#lib/data/products';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => teas.map((tea) => ({ slug: tea.slug }));

export const load: PageLoad = ({ params }) => {
	const tea = teas.find((item) => item.slug === params.slug);
	if (!tea) {
		error(404, 'Tea not found');
	}
	return { tea };
};
