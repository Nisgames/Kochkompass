import { describe, expect, it } from 'vitest';
import { scaleAmount, stepIngredients } from './recipe-math';
import type { Ingredient } from './types';

describe('scaleAmount', () => {
	it('scales proportionally to the new serving count', () => {
		expect(scaleAmount(200, 4, 2)).toBe(100);
		expect(scaleAmount(200, 4, 8)).toBe(400);
	});

	it('returns the amount unchanged when servings match', () => {
		expect(scaleAmount(150, 4, 4)).toBe(150);
	});

	it('passes through null amounts', () => {
		expect(scaleAmount(null, 4, 2)).toBeNull();
	});

	it('passes through the amount unchanged for an invalid original serving count', () => {
		expect(scaleAmount(200, 0, 2)).toBe(200);
		expect(scaleAmount(200, -1, 2)).toBe(200);
	});
});

describe('stepIngredients', () => {
	const ingredients: Ingredient[] = [
		{ name: 'Spaghetti', amount: 400, unit: 'g' },
		{ name: 'Knoblauch', amount: 3, unit: 'Zehen' },
		{ name: 'Olivenöl', amount: 4, unit: 'EL' }
	];

	it('resolves ingredient indices to the referenced ingredients', () => {
		expect(stepIngredients({ instruction: '', ingredientIndices: [1, 2] }, ingredients)).toEqual([
			ingredients[1],
			ingredients[2]
		]);
	});

	it('returns an empty array for a step with no linked ingredients', () => {
		expect(stepIngredients({ instruction: '', ingredientIndices: [] }, ingredients)).toEqual([]);
	});

	it('returns an empty array when there is no current step', () => {
		expect(stepIngredients(undefined, ingredients)).toEqual([]);
	});

	it('skips indices that are out of range', () => {
		expect(stepIngredients({ instruction: '', ingredientIndices: [0, 99] }, ingredients)).toEqual([
			ingredients[0]
		]);
	});
});
