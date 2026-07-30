/// <reference path="../pb_data/types.d.ts" />
migrate(
	(app) => {
		const collection = app.findCollectionByNameOrId('_pb_users_auth_');

		// update collection data
		unmarshal(
			{
				listRule: '@request.auth.id != ""',
				updateRule: 'id = @request.auth.id',
				deleteRule: 'id = @request.auth.id',
				viewRule: ''
			},
			collection
		);

		// add field
		collection.fields.addAt(
			collection.fields.length,
			new Field({
				autogeneratePattern: '',
				hidden: false,
				id: 'text_username',
				max: 32,
				min: 3,
				name: 'username',
				pattern: '',
				presentable: true,
				primaryKey: false,
				required: true,
				system: false,
				type: 'text'
			})
		);

		// add field
		collection.fields.addAt(
			collection.fields.length,
			new Field({
				cascadeDelete: false,
				collectionId: 'pbc_recipes',
				hidden: false,
				id: 'relation_favoriteRecipes',
				maxSelect: 999,
				minSelect: 0,
				name: 'favoriteRecipes',
				presentable: false,
				required: false,
				system: false,
				type: 'relation'
			})
		);

		return app.save(collection);
	},
	(app) => {
		const collection = app.findCollectionByNameOrId('_pb_users_auth_');

		// update collection data
		unmarshal(
			{
				listRule: 'id = @request.auth.id',
				updateRule: null,
				deleteRule: null,
				viewRule: 'id = @request.auth.id'
			},
			collection
		);

		// remove field
		collection.fields.removeById('text_username');

		// remove field
		collection.fields.removeById('relation_favoriteRecipes');

		return app.save(collection);
	}
);
