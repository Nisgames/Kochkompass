import { error, fail, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { parseRecipeForm } from '$lib/server/recipe-form';
import type { Recipe } from '$lib/types';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	let recipe: Recipe;
	try {
		recipe = await locals.pb.collection('recipes').getOne<Recipe>(params.id);
	} catch {
		error(404, 'Rezept nicht gefunden.');
	}

	if (!locals.user || locals.user.id !== recipe.author) {
		error(403, 'Du darfst dieses Rezept nicht bearbeiten.');
	}

	return { recipe };
};

export const actions: Actions = {
	update: async ({ locals, params, request }) => {
		let existing: Recipe;
		try {
			existing = await locals.pb.collection('recipes').getOne<Recipe>(params.id);
		} catch {
			return fail(404, { message: 'Rezept nicht gefunden.' });
		}

		if (!locals.user || locals.user.id !== existing.author) {
			return fail(403, { message: 'Du darfst dieses Rezept nicht bearbeiten.' });
		}

		let data: FormData;
		try {
			data = parseRecipeForm(await request.formData());
		} catch (err) {
			return fail(400, { message: err instanceof Error ? err.message : 'Ungültige Eingabe.' });
		}

		try {
			await locals.pb.collection('recipes').update(params.id, data);
		} catch {
			return fail(500, { message: 'Rezept konnte nicht gespeichert werden.' });
		}

		redirect(303, resolve('/rezepte/[id]', { id: params.id }));
	}
};
