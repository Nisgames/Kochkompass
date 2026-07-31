import type { Ingredient, RecipeStep } from '$lib/types';

export function parseRecipeForm(formData: FormData): FormData {
	const title = String(formData.get('title') ?? '').trim();
	const durationMinutes = Number(formData.get('durationMinutes'));
	const servings = Number(formData.get('servings'));

	if (!title) throw new Error('Bitte einen Titel angeben.');
	if (!(durationMinutes > 0)) throw new Error('Bitte eine gültige Dauer angeben.');
	if (!(servings >= 1)) throw new Error('Bitte eine gültige Portionsanzahl angeben.');

	let ingredients: Ingredient[];
	let steps: RecipeStep[];
	try {
		ingredients = JSON.parse(String(formData.get('ingredients') ?? '[]'));
		steps = JSON.parse(String(formData.get('steps') ?? '[]'));
	} catch {
		throw new Error('Zutaten oder Schritte konnten nicht gelesen werden.');
	}

	const out = new FormData();
	out.set('title', title);
	out.set('description', String(formData.get('description') ?? ''));
	out.set('durationMinutes', String(durationMinutes));
	out.set('servings', String(servings));
	out.set('isPrivate', formData.get('isPrivate') === 'on' ? 'true' : 'false');
	out.set('ingredients', JSON.stringify(ingredients));
	out.set('steps', JSON.stringify(steps));
	for (const tag of formData.getAll('tags')) {
		out.append('tags', tag);
	}

	const image = formData.get('imageUrl');
	if (image instanceof File && image.size > 0) {
		out.set('imageUrl', image);
	} else if (formData.get('removeImage') === 'true') {
		out.set('imageUrl', '');
	}

	return out;
}
