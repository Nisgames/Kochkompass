import { fail, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { ClientResponseError } from 'pocketbase';
import { parsePasswordForm, parseUsernameForm } from '$lib/server/profile-form';
import type { PbUser, Recipe } from '$lib/types';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		redirect(303, `${resolve('/login')}?redirectTo=${encodeURIComponent('/profil')}`);
	}

	let recipes: Recipe[];
	try {
		recipes = await locals.pb.collection('recipes').getFullList<Recipe>({
			filter: locals.pb.filter('author = {:id}', { id: locals.user.id })
		});
	} catch {
		recipes = [];
	}

	return { user: locals.user, recipes };
};

export const actions: Actions = {
	updateProfile: async ({ locals, request }) => {
		if (!locals.user) {
			return fail(401, { message: 'Bitte anmelden.' });
		}

		let data: FormData;
		try {
			data = parseUsernameForm(await request.formData());
		} catch (err) {
			return fail(400, {
				profileError: err instanceof Error ? err.message : 'Ungültige Eingabe.'
			});
		}

		try {
			await locals.pb.collection('users').update<PbUser>(locals.user.id, data);
		} catch (err) {
			const profileError =
				err instanceof ClientResponseError
					? 'Profil konnte nicht gespeichert werden — Benutzername bereits vergeben?'
					: 'Profil konnte nicht gespeichert werden.';
			return fail(400, { profileError });
		}

		return { profileMessage: 'Profil gespeichert.' };
	},

	updatePassword: async ({ locals, request }) => {
		if (!locals.user) {
			return fail(401, { message: 'Bitte anmelden.' });
		}

		let data: FormData;
		try {
			data = parsePasswordForm(await request.formData());
		} catch (err) {
			return fail(400, {
				passwordError: err instanceof Error ? err.message : 'Ungültige Eingabe.'
			});
		}

		try {
			await locals.pb.collection('users').update(locals.user.id, data);
		} catch {
			return fail(400, { passwordError: 'Altes Passwort ist falsch.' });
		}

		return { passwordMessage: 'Passwort geändert.' };
	}
};
