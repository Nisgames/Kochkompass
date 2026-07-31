import { error, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import type { PbUser, Recipe } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		redirect(303, `${resolve('/login')}?redirectTo=${encodeURIComponent('/favoriten')}`);
	}

	try {
		const user = await locals.pb
			.collection('users')
			.getOne<PbUser & { expand?: { favoriteRecipes?: Recipe[] } }>(locals.user.id, {
				expand: 'favoriteRecipes'
			});
		return { recipes: user.expand?.favoriteRecipes ?? [] };
	} catch {
		error(500, 'Favoriten konnten nicht geladen werden.');
	}
};
