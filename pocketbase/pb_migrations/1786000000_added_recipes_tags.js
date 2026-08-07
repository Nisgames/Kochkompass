/// <reference path="../pb_data/types.d.ts" />
migrate(
	(app) => {
		const collection = app.findCollectionByNameOrId('pbc_recipes');

		const field = collection.fields.getById('select_tags');
		field.values = [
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
		];

		return app.save(collection);
	},
	(app) => {
		const collection = app.findCollectionByNameOrId('pbc_recipes');

		const field = collection.fields.getById('select_tags');
		field.values = [
			'Hauptgericht',
			'Vorspeise',
			'Dessert',
			'Frühstück',
			'Snack',
			'vegetarisch',
			'vegan',
			'schnell',
			'glutenfrei',
			'low-carb',
			'festlich',
			'resteverwertung'
		];

		return app.save(collection);
	}
);
