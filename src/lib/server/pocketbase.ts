import PocketBase from 'pocketbase';
import { PUBLIC_POCKETBASE_URL } from '$env/static/public';
import { env } from '$env/dynamic/private';

// Server-side requests can use a different (e.g. internal Docker network) address
// than the browser-facing PUBLIC_POCKETBASE_URL. Falls back to it for local dev,
// where both sides reach PocketBase the same way.
const serverUrl = env.POCKETBASE_URL || PUBLIC_POCKETBASE_URL;

export function createServerClient(cookieHeader?: string | null) {
	const pb = new PocketBase(serverUrl);
	if (cookieHeader) {
		pb.authStore.loadFromCookie(cookieHeader);
	}
	return pb;
}
