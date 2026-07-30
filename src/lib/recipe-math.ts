import type { Ingredient, RecipeStep } from './types';

export function scaleAmount(
	amount: number | null,
	originalServings: number,
	currentServings: number
): number | null {
	if (amount === null || originalServings <= 0) return amount;
	return (amount / originalServings) * currentServings;
}

export function stepIngredients(
	step: RecipeStep | undefined,
	ingredients: Ingredient[]
): Ingredient[] {
	if (!step) return [];
	return step.ingredientIndices.map((i) => ingredients[i]).filter(Boolean);
}
