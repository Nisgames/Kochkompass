import { error, fail, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import type { Actions, PageServerLoad } from './$types';
import type { Recipe } from '$lib/types';

export const load: PageServerLoad = async ({ locals, params }) => {
	try {
		const recipe = await locals.pb.collection('recipes').getOne<Recipe>(params.id, {
			expand: 'author'
		});
		return { recipe, isOwner: locals.user?.id === recipe.author };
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
	},

	delete: async ({ locals, params }) => {
		let recipe: Recipe;
		try {
			recipe = await locals.pb.collection('recipes').getOne<Recipe>(params.id);
		} catch {
			return fail(404, { message: 'Rezept nicht gefunden.' });
		}

		if (!locals.user || locals.user.id !== recipe.author) {
			return fail(403, { message: 'Du darfst dieses Rezept nicht löschen.' });
		}

		try {
			await locals.pb.collection('recipes').delete(params.id);
		} catch {
			return fail(500, { message: 'Rezept konnte nicht gelöscht werden.' });
		}

		redirect(303, resolve('/'));
	}
};
