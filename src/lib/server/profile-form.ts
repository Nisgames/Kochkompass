export function parseUsernameForm(formData: FormData): FormData {
	const username = String(formData.get('username') ?? '').trim();

	if (username.length < 3 || username.length > 32) {
		throw new Error('Benutzername muss zwischen 3 und 32 Zeichen lang sein.');
	}

	const out = new FormData();
	out.set('username', username);

	const avatar = formData.get('avatar');
	if (avatar instanceof File && avatar.size > 0) {
		out.set('avatar', avatar);
	} else if (formData.get('removeAvatar') === 'true') {
		out.set('avatar', '');
	}

	return out;
}

export function parsePasswordForm(formData: FormData): FormData {
	const oldPassword = String(formData.get('oldPassword') ?? '');
	const password = String(formData.get('password') ?? '');
	const passwordConfirm = String(formData.get('passwordConfirm') ?? '');

	if (!oldPassword) {
		throw new Error('Bitte das aktuelle Passwort angeben.');
	}
	if (password !== passwordConfirm) {
		throw new Error('Die Passwörter stimmen nicht überein.');
	}

	const out = new FormData();
	out.set('oldPassword', oldPassword);
	out.set('password', password);
	out.set('passwordConfirm', passwordConfirm);
	return out;
}
