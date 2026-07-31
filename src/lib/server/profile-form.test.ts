import { describe, expect, it } from 'vitest';
import { parsePasswordForm, parseUsernameForm } from './profile-form';

function formData(entries: Record<string, string | File>): FormData {
	const fd = new FormData();
	for (const [key, value] of Object.entries(entries)) {
		fd.set(key, value);
	}
	return fd;
}

describe('parseUsernameForm', () => {
	it('throws for a username that is too short', () => {
		expect(() => parseUsernameForm(formData({ username: 'ab' }))).toThrow(
			'Benutzername muss zwischen 3 und 32 Zeichen lang sein.'
		);
	});

	it('throws for a username that is too long', () => {
		expect(() => parseUsernameForm(formData({ username: 'a'.repeat(33) }))).toThrow(
			'Benutzername muss zwischen 3 und 32 Zeichen lang sein.'
		);
	});

	it('trims whitespace and accepts a valid username', () => {
		const out = parseUsernameForm(formData({ username: '  testkoch  ' }));
		expect(out.get('username')).toBe('testkoch');
		expect(out.has('avatar')).toBe(false);
	});

	it('forwards a newly uploaded avatar file', () => {
		const avatar = new File(['x'], 'avatar.jpg', { type: 'image/jpeg' });
		const out = parseUsernameForm(formData({ username: 'testkoch', avatar }));
		expect(out.get('avatar')).toBe(avatar);
	});

	it('clears the avatar when removeAvatar is set and no new file is given', () => {
		const out = parseUsernameForm(formData({ username: 'testkoch', removeAvatar: 'true' }));
		expect(out.get('avatar')).toBe('');
	});
});

describe('parsePasswordForm', () => {
	it('throws when the old password is missing', () => {
		expect(() =>
			parsePasswordForm(formData({ password: 'newpassword1', passwordConfirm: 'newpassword1' }))
		).toThrow('Bitte das aktuelle Passwort angeben.');
	});

	it('throws when the new passwords do not match', () => {
		expect(() =>
			parsePasswordForm(
				formData({
					oldPassword: 'oldpassword1',
					password: 'newpassword1',
					passwordConfirm: 'different1'
				})
			)
		).toThrow('Die Passwörter stimmen nicht überein.');
	});

	it('builds the FormData for a valid password change', () => {
		const out = parsePasswordForm(
			formData({
				oldPassword: 'oldpassword1',
				password: 'newpassword1',
				passwordConfirm: 'newpassword1'
			})
		);
		expect(out.get('oldPassword')).toBe('oldpassword1');
		expect(out.get('password')).toBe('newpassword1');
		expect(out.get('passwordConfirm')).toBe('newpassword1');
	});
});
