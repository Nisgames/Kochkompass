import { pb } from './pocketbase';
import type { PbUser, Recipe } from './types';

export function recipeImageUrl(
	recipe: Pick<Recipe, 'id' | 'imageUrl' | 'collectionId' | 'collectionName'>
): string | null {
	if (!recipe.imageUrl) return null;
	return pb.files.getURL(recipe, recipe.imageUrl);
}

export function userAvatarUrl(
	user: Pick<PbUser, 'id' | 'avatar' | 'collectionId' | 'collectionName'>
): string | null {
	if (!user.avatar) return null;
	return pb.files.getURL(user, user.avatar);
}
