import { describe, expect, it } from 'vitest';
import { recipeImageUrl } from './image';

const base = { id: 'rec1', collectionId: 'col1', collectionName: 'recipes' };

describe('recipeImageUrl', () => {
	it('returns null when the recipe has no image', () => {
		expect(recipeImageUrl({ ...base, imageUrl: '' })).toBeNull();
	});

	it('builds a file URL when an image is set', () => {
		const url = recipeImageUrl({ ...base, imageUrl: 'photo.jpg' });
		expect(url).toContain('/api/files/col1/rec1/photo.jpg');
	});
});
