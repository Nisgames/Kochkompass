import { expect, test } from '@playwright/test';

// Requires `npm run pb:serve` + `npm run pb:seed` to have been run beforehand.

test('register, create, edit, favorite and delete a recipe', async ({ page }) => {
	const unique = Date.now();
	const email = `e2e-${unique}@kochkompass.local`;
	const username = `e2e${unique}`;
	const password = 'test1234';
	const title = `E2E Testrezept ${unique}`;
	const editedTitle = `${title} (bearbeitet)`;

	await page.goto('/registrieren');
	await page.getByLabel('Benutzername').fill(username);
	await page.getByLabel('E-Mail').fill(email);
	await page.getByLabel('Passwort', { exact: true }).fill(password);
	await page.getByLabel('Passwort bestätigen').fill(password);
	await page.getByRole('button', { name: 'Registrieren' }).click();

	await expect(page.getByText(username)).toBeVisible();

	await page.getByRole('link', { name: 'Neues Rezept' }).click();
	await page.getByLabel('Titel').fill(title);
	await page.getByLabel('Dauer (Minuten)').fill('15');
	await page.getByLabel('Portionen').fill('2');
	await page.getByRole('button', { name: '+ Zutat' }).click();
	await page.getByPlaceholder('Name').fill('Mehl');
	await page.getByRole('button', { name: '+ Schritt' }).click();
	await page.getByPlaceholder('Anweisung').fill('Mehl in eine Schüssel geben.');
	await page.getByLabel('Mehl').check();
	await page.getByRole('button', { name: 'Speichern' }).click();

	await expect(page.getByRole('heading', { name: title })).toBeVisible();

	await page.getByRole('link', { name: /Bearbeiten/ }).click();
	await page.getByLabel('Titel').fill(editedTitle);
	await page.getByRole('button', { name: 'Speichern' }).click();

	await expect(page.getByRole('heading', { name: editedTitle })).toBeVisible();

	await page.goto('/');
	const card = page.getByRole('link', { name: /Spaghetti Aglio e Olio/ });
	await card.click();
	await page.getByRole('button', { name: /Merken/ }).click();
	await expect(page.getByRole('button', { name: /Gemerkt/ })).toBeVisible();

	await page.getByRole('link', { name: 'Favoriten' }).click();
	await expect(page.getByRole('heading', { name: 'Meine Favoriten' })).toBeVisible();
	await expect(page.getByRole('link', { name: /Spaghetti Aglio e Olio/ })).toBeVisible();

	await page.goto(`/?q=${encodeURIComponent(editedTitle)}`);
	await page.getByRole('link', { name: editedTitle }).click();
	page.once('dialog', (dialog) => dialog.accept());
	await page.getByRole('button', { name: /Löschen/ }).click();

	await expect(page.getByRole('heading', { name: 'Rezepte entdecken' })).toBeVisible();
	await page.goto(`/?q=${encodeURIComponent(title)}`);
	await expect(page.getByRole('link', { name: title })).toHaveCount(0);
});
