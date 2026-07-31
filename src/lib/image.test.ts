import { describe, expect, it } from 'vitest';
import { recipeImageUrl, userAvatarUrl } from './image';

const base = { id: 'rec1', collectionId: 'col1', collectionName: 'recipes' };
const userBase = { id: 'user1', collectionId: 'col2', collectionName: '_pb_users_auth_' };

describe('recipeImageUrl', () => {
	it('returns null when the recipe has no image', () => {
		expect(recipeImageUrl({ ...base, imageUrl: '' })).toBeNull();
	});

	it('builds a file URL when an image is set', () => {
		const url = recipeImageUrl({ ...base, imageUrl: 'photo.jpg' });
		expect(url).toContain('/api/files/col1/rec1/photo.jpg');
	});
});

describe('userAvatarUrl', () => {
	it('returns null when the user has no avatar', () => {
		expect(userAvatarUrl({ ...userBase, avatar: '' })).toBeNull();
	});

	it('builds a file URL when an avatar is set', () => {
		const url = userAvatarUrl({ ...userBase, avatar: 'avatar.jpg' });
		expect(url).toContain('/api/files/col2/user1/avatar.jpg');
	});
});
