import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import RecipeCard from './RecipeCard.svelte';
import type { Recipe } from '$lib/types';

const recipe: Recipe = {
	id: 'rec1',
	title: 'Kürbissuppe',
	description: '',
	durationMinutes: 30,
	tags: ['Hauptgericht', 'vegetarisch'],
	imageUrl: '',
	servings: 4,
	ingredients: [],
	steps: [],
	author: 'user1',
	isPrivate: false,
	created: '',
	updated: '',
	collectionId: 'col1',
	collectionName: 'recipes'
};

describe('RecipeCard', () => {
	it('shows the title, duration and tags', async () => {
		const screen = render(RecipeCard, { recipe });

		await expect.element(screen.getByText('Kürbissuppe')).toBeVisible();
		await expect.element(screen.getByText('30 min')).toBeVisible();
		await expect.element(screen.getByText('Hauptgericht')).toBeVisible();
		await expect.element(screen.getByText('vegetarisch')).toBeVisible();
	});

	it('links to the recipe detail page', async () => {
		const screen = render(RecipeCard, { recipe });

		const link = screen.getByRole('link');
		await expect.element(link).toHaveAttribute('href', '/rezepte/rec1');
	});

	it('shows a placeholder when there is no image', async () => {
		const screen = render(RecipeCard, { recipe });
		await expect.element(screen.getByText('🍲')).toBeVisible();
	});
});
