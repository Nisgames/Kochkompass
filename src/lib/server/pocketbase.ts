import PocketBase from 'pocketbase';
import { PUBLIC_POCKETBASE_URL } from '$env/static/public';

export function createServerClient(cookieHeader?: string | null) {
	const pb = new PocketBase(PUBLIC_POCKETBASE_URL);
	if (cookieHeader) {
		pb.authStore.loadFromCookie(cookieHeader);
	}
	return pb;
}
