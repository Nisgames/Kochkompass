import { fail, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { parseRecipeForm } from '$lib/server/recipe-form';
import type { Recipe } from '$lib/types';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	if (!locals.user) {
		redirect(303, `${resolve('/login')}?redirectTo=${encodeURIComponent('/rezepte/neu')}`);
	}
};

export const actions: Actions = {
	create: async ({ locals, request }) => {
		if (!locals.user) {
			return fail(401, { message: 'Bitte anmelden.' });
		}

		let data: FormData;
		try {
			data = parseRecipeForm(await request.formData());
		} catch (err) {
			return fail(400, { message: err instanceof Error ? err.message : 'Ungültige Eingabe.' });
		}

		data.set('author', locals.user.id);

		let recipeId: string;
		try {
			const recipe = await locals.pb.collection('recipes').create<Recipe>(data);
			recipeId = recipe.id;
		} catch {
			return fail(500, { message: 'Rezept konnte nicht gespeichert werden.' });
		}

		redirect(303, resolve('/rezepte/[id]', { id: recipeId }));
	}
};
