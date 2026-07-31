/// <reference path="../pb_data/types.d.ts" />
migrate(
	(app) => {
		const collection = app.findCollectionByNameOrId('_pb_users_auth_');

		// tighten the base auth collection's built-in avatar field to match
		// the recipe imageUrl field's constraints
		const field = collection.fields.getById('file376926767');
		field.maxSize = 5242880;
		field.mimeTypes = ['image/jpeg', 'image/png', 'image/webp'];

		return app.save(collection);
	},
	(app) => {
		const collection = app.findCollectionByNameOrId('_pb_users_auth_');

		const field = collection.fields.getById('file376926767');
		field.maxSize = 0;
		field.mimeTypes = ['image/jpeg', 'image/png', 'image/svg+xml', 'image/gif', 'image/webp'];

		return app.save(collection);
	}
);
