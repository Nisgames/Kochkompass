import { pb } from './pocketbase';
import type { Recipe } from './types';

export function recipeImageUrl(
	recipe: Pick<Recipe, 'id' | 'imageUrl' | 'collectionId' | 'collectionName'>
): string | null {
	if (!recipe.imageUrl) return null;
	return pb.files.getURL(recipe, recipe.imageUrl);
}
