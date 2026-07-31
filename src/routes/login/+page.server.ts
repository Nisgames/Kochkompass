import { fail, redirect } from '@sveltejs/kit';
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
		const password = String(data.get('password') ?? '');

		try {
			await locals.pb.collection('users').authWithPassword(email, password);
		} catch {
			return fail(400, { message: 'E-Mail oder Passwort ist falsch.', email });
		}

		redirect(303, url.searchParams.get('redirectTo') || '/');
	}
};
