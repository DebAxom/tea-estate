import { error } from '@sveltejs/kit';
import { gardens } from '#lib/data/gardens';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => gardens.map((garden) => ({ slug: garden.slug }));

export const load: PageLoad = ({ params }) => {
	const garden = gardens.find((item) => item.slug === params.slug);
	if (!garden) {
		error(404, 'Garden not found');
	}
	return { garden };
};
