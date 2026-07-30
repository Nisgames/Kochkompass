import { pb } from './pocketbase';
import type { PbUser } from './types';

let user = $state<PbUser | null>(pb.authStore.record as PbUser | null);

pb.authStore.onChange(() => {
	user = pb.authStore.record as PbUser | null;
});

export function getUser() {
	return user;
}

export function isLoggedIn() {
	return pb.authStore.isValid;
}

export function logout() {
	pb.authStore.clear();
}
