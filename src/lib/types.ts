export interface Ingredient {
	name: string;
	amount: number | null;
	unit: string;
}

export interface RecipeStep {
	instruction: string;
	ingredientIndices: number[];
}

export const RECIPE_TAGS = [
	'Hauptgericht',
	'Vorspeise',
	'Dessert',
	'Frühstück',
	'Snack',
	'herzhaft',
	'süß',
	'vegetarisch',
	'vegan',
	'schnell',
	'glutenfrei',
	'low-carb',
	'festlich',
	'resteverwertung'
] as const;

export type RecipeTag = (typeof RECIPE_TAGS)[number];

export interface PbUser {
	id: string;
	username: string;
	favoriteRecipes: string[];
	emailVisibility: boolean;
	email?: string;
	avatar: string;
	collectionId: string;
	collectionName: string;
}

export interface Recipe {
	id: string;
	title: string;
	description: string;
	durationMinutes: number;
	tags: RecipeTag[];
	imageUrl: string;
	servings: number;
	ingredients: Ingredient[];
	steps: RecipeStep[];
	author: string;
	isPrivate: boolean;
	created: string;
	updated: string;
	expand?: { author?: PbUser };
	collectionId: string;
	collectionName: string;
}
