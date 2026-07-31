import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import type { Recipe } from '$lib/types';

export const load: PageServerLoad = async ({ locals, url }) => {
	const q = url.searchParams.get('q')?.trim() ?? '';
	const tags = url.searchParams.getAll('tags').filter(Boolean);

	const filterParts: string[] = [];
	const filterParams: Record<string, unknown> = {};

	if (q) {
		filterParts.push('title ~ {:q}');
		filterParams.q = q;
	}
	for (const [i, tag] of tags.entries()) {
		filterParts.push(`tags ?~ {:tag${i}}`);
		filterParams[`tag${i}`] = tag;
	}

	const filter = filterParts.length ? locals.pb.filter(filterParts.join(' && '), filterParams) : '';

	try {
		const recipes = await locals.pb.collection('recipes').getFullList<Recipe>({
			filter,
			sort: '-created',
			expand: 'author'
		});
		return { recipes, q, tags };
	} catch (err) {
		console.error('Failed to load recipes:', err);
		error(500, 'Rezepte konnten nicht geladen werden.');
	}
};
