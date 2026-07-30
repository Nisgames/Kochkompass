import { expect, test } from '@playwright/test';

// Requires `npm run pb:serve` + `npm run pb:seed` to have been run beforehand.

test('browsing a recipe from the list through cooking mode', async ({ page }) => {
	await page.goto('/');

	await expect(page.getByRole('heading', { name: 'Rezepte entdecken' })).toBeVisible();

	const card = page.getByRole('link', { name: /Spaghetti Aglio e Olio/ });
	await expect(card).toBeVisible();
	await card.click();

	await expect(page.getByRole('heading', { name: 'Spaghetti Aglio e Olio' })).toBeVisible();
	await expect(page.getByText('Zutaten')).toBeVisible();
	await expect(page.getByText('Zubereitung')).toBeVisible();

	await page.getByRole('link', { name: /Jetzt kochen/ }).click();

	await expect(page.getByText('1 / 5')).toBeVisible();
	await expect(
		page.getByText('Wasser in einem großen Topf salzen und zum Kochen bringen.')
	).toBeVisible();

	await page.getByRole('button', { name: 'Weiter →' }).click();

	await expect(page.getByText('2 / 5')).toBeVisible();
	await expect(page.getByText('Spaghetti nach Packungsanweisung al dente kochen.')).toBeVisible();

	await page.getByRole('link', { name: '✕ Beenden' }).click();
	await expect(page.getByRole('heading', { name: 'Spaghetti Aglio e Olio' })).toBeVisible();
});
