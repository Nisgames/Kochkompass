import { error, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import type { Recipe } from '$lib/types';

export const load: PageServerLoad = async ({ locals, params }) => {
	try {
		const recipe = await locals.pb.collection('recipes').getOne<Recipe>(params.id, {
			expand: 'author'
		});
		return { recipe };
	} catch {
		error(404, 'Rezept nicht gefunden.');
	}
};

export const actions: Actions = {
	toggleFavorite: async ({ locals, params }) => {
		if (!locals.user) {
			return fail(401, { message: 'Bitte anmelden.' });
		}
		const isFavorite = locals.user.favoriteRecipes.includes(params.id);
		try {
			await locals.pb.collection('users').update(locals.user.id, {
				[isFavorite ? 'favoriteRecipes-' : 'favoriteRecipes+']: params.id
			});
		} catch {
			return fail(500, { message: 'Favorit konnte nicht aktualisiert werden.' });
		}
		return { isFavorite: !isFavorite };
	}
};
