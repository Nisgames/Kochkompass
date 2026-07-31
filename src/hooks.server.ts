import type { Handle } from '@sveltejs/kit';
import { createServerClient } from '$lib/server/pocketbase';
import type { PbUser } from '$lib/types';

export const handle: Handle = async ({ event, resolve }) => {
	const pb = createServerClient(event.request.headers.get('cookie'));

	try {
		if (pb.authStore.isValid) {
			await pb.collection('users').authRefresh();
		}
	} catch {
		pb.authStore.clear();
	}

	event.locals.pb = pb;
	Object.defineProperty(event.locals, 'user', {
		enumerable: true,
		get: () => pb.authStore.record as PbUser | null
	});

	const response = await resolve(event);

	response.headers.append(
		'set-cookie',
		pb.authStore.exportToCookie({
			secure: event.url.protocol === 'https:',
			httpOnly: true,
			sameSite: 'lax'
		})
	);

	return response;
};
