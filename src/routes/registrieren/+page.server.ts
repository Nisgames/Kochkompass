import { fail, redirect } from '@sveltejs/kit';
import { ClientResponseError } from 'pocketbase';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals, url }) => {
	if (locals.user) {
		redirect(303, url.searchParams.get('redirectTo') || '/');
	}
};

export const actions: Actions = {
	default: async ({ locals, request, url }) => {
		const data = await request.formData();
		const email = String(data.get('email') ?? '');
		const username = String(data.get('username') ?? '');
		const password = String(data.get('password') ?? '');
		const passwordConfirm = String(data.get('passwordConfirm') ?? '');

		if (password !== passwordConfirm) {
			return fail(400, { message: 'Die Passwörter stimmen nicht überein.', email, username });
		}

		try {
			await locals.pb.collection('users').create({
				email,
				username,
				password,
				passwordConfirm,
				emailVisibility: false
			});
			await locals.pb.collection('users').authWithPassword(email, password);
		} catch (err) {
			const message =
				err instanceof ClientResponseError
					? 'Registrierung fehlgeschlagen — E-Mail oder Benutzername bereits vergeben?'
					: 'Registrierung fehlgeschlagen.';
			return fail(400, { message, email, username });
		}

		redirect(303, url.searchParams.get('redirectTo') || '/');
	}
};
