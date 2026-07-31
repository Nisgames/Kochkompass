// Populates the local PocketBase instance with test data for development.
// Run manually against a running `npm run pb:serve` instance: node pocketbase/seed.js
// Override the target with POCKETBASE_URL, e.g. to seed a Docker/homeserver instance.
import PocketBase from 'pocketbase';

const pb = new PocketBase(process.env.POCKETBASE_URL ?? 'http://127.0.0.1:8090');

const email = 'test@kochkompass.local';
const password = 'test1234';

async function ensureTestUser() {
	try {
		await pb.collection('users').create({
			email,
			password,
			passwordConfirm: password,
			username: 'testkoch',
			emailVisibility: false
		});
	} catch {
		// already exists
	}
	await pb.collection('users').authWithPassword(email, password);
	return pb.authStore.record.id;
}

async function createRecipe(authorId, data) {
	return pb.collection('recipes').create({ ...data, author: authorId });
}

async function main() {
	const authorId = await ensureTestUser();

	await createRecipe(authorId, {
		title: 'Spaghetti Aglio e Olio',
		description: 'Ein schnelles italienisches Klassiker-Gericht mit Knoblauch und Olivenöl.',
		durationMinutes: 20,
		tags: ['Hauptgericht', 'vegetarisch', 'schnell'],
		servings: 2,
		isPrivate: false,
		ingredients: [
			{ name: 'Spaghetti', amount: 200, unit: 'g' },
			{ name: 'Knoblauchzehen', amount: 4, unit: 'Stück' },
			{ name: 'Olivenöl', amount: 60, unit: 'ml' },
			{ name: 'Chiliflocken', amount: 1, unit: 'TL' },
			{ name: 'Petersilie', amount: 1, unit: 'Bund' },
			{ name: 'Salz', amount: null, unit: 'nach Geschmack' }
		],
		steps: [
			{
				instruction: 'Wasser in einem großen Topf salzen und zum Kochen bringen.',
				ingredientIndices: [0, 5]
			},
			{ instruction: 'Spaghetti nach Packungsanweisung al dente kochen.', ingredientIndices: [0] },
			{
				instruction: 'Knoblauch fein hacken und in Olivenöl bei niedriger Hitze goldbraun braten.',
				ingredientIndices: [1, 2]
			},
			{ instruction: 'Chiliflocken hinzugeben und kurz mitbraten.', ingredientIndices: [3] },
			{
				instruction:
					'Abgetropfte Spaghetti in die Pfanne geben, gut vermengen und mit Petersilie bestreuen.',
				ingredientIndices: [0, 4]
			}
		]
	});

	await createRecipe(authorId, {
		title: 'Kürbissuppe',
		description: 'Cremige Kürbissuppe mit Ingwer und Kokosmilch — perfekt für kalte Tage.',
		durationMinutes: 40,
		tags: ['Vorspeise', 'vegan', 'glutenfrei', 'festlich'],
		servings: 4,
		isPrivate: false,
		ingredients: [
			{ name: 'Hokkaido-Kürbis', amount: 1, unit: 'Stück' },
			{ name: 'Zwiebel', amount: 1, unit: 'Stück' },
			{ name: 'Ingwer', amount: 20, unit: 'g' },
			{ name: 'Kokosmilch', amount: 400, unit: 'ml' },
			{ name: 'Gemüsebrühe', amount: 500, unit: 'ml' },
			{ name: 'Currypulver', amount: 1, unit: 'TL' }
		],
		steps: [
			{ instruction: 'Kürbis waschen, entkernen und in Stücke schneiden.', ingredientIndices: [0] },
			{ instruction: 'Zwiebel und Ingwer fein hacken.', ingredientIndices: [1, 2] },
			{
				instruction: 'Zwiebel und Ingwer anschwitzen, Kürbis dazugeben und kurz mitbraten.',
				ingredientIndices: [0, 1, 2]
			},
			{
				instruction:
					'Mit Gemüsebrühe ablöschen und 20 Minuten köcheln lassen, bis der Kürbis weich ist.',
				ingredientIndices: [4]
			},
			{
				instruction: 'Kokosmilch und Currypulver einrühren, pürieren und abschmecken.',
				ingredientIndices: [3, 5]
			}
		]
	});

	await createRecipe(authorId, {
		title: 'Schokoladenkuchen',
		description: 'Saftiger Schokoladenkuchen für besondere Anlässe.',
		durationMinutes: 60,
		tags: ['Dessert', 'vegetarisch', 'festlich'],
		servings: 8,
		isPrivate: false,
		ingredients: [
			{ name: 'Zartbitterschokolade', amount: 200, unit: 'g' },
			{ name: 'Butter', amount: 200, unit: 'g' },
			{ name: 'Zucker', amount: 180, unit: 'g' },
			{ name: 'Eier', amount: 4, unit: 'Stück' },
			{ name: 'Mehl', amount: 120, unit: 'g' }
		],
		steps: [
			{
				instruction: 'Ofen auf 180°C vorheizen und eine Springform fetten.',
				ingredientIndices: []
			},
			{
				instruction: 'Schokolade und Butter über einem Wasserbad schmelzen.',
				ingredientIndices: [0, 1]
			},
			{ instruction: 'Zucker und Eier schaumig schlagen.', ingredientIndices: [2, 3] },
			{
				instruction: 'Schokoladenmasse und Mehl unterheben und alles glatt verrühren.',
				ingredientIndices: [0, 1, 4]
			},
			{ instruction: '35-40 Minuten backen, bis die Oberfläche fest ist.', ingredientIndices: [] }
		]
	});

	await createRecipe(authorId, {
		title: 'Privates Testrezept',
		description: 'Dient nur zum Testen der isPrivate-Sichtbarkeitsregeln.',
		durationMinutes: 10,
		tags: ['Snack', 'schnell'],
		servings: 1,
		isPrivate: true,
		ingredients: [{ name: 'Testzutat', amount: 1, unit: 'Stück' }],
		steps: [{ instruction: 'Ein einzelner Testschritt.', ingredientIndices: [0] }]
	});

	console.log('Seed data created.');
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});
