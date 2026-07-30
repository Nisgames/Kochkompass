import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import type { Recipe } from '$lib/types';

export const load: PageServerLoad = async ({ locals, params }) => {
	try {
		const recipe = await locals.pb.collection('recipes').getOne<Recipe>(params.id);
		return { recipe };
	} catch {
		error(404, 'Rezept nicht gefunden.');
	}
};
