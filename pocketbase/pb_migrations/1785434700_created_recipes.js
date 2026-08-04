/// <reference path="../pb_data/types.d.ts" />
migrate(
	(app) => {
		const collection = new Collection({
			createRule: '@request.auth.id != "" && @request.auth.id = author',
			deleteRule: 'author = @request.auth.id',
			fields: [
				{
					autogeneratePattern: '[a-z0-9]{15}',
					hidden: false,
					id: 'text_id',
					max: 15,
					min: 15,
					name: 'id',
					pattern: '^[a-z0-9]+$',
					presentable: false,
					primaryKey: true,
					required: true,
					system: true,
					type: 'text'
				},
				{
					autogeneratePattern: '',
					hidden: false,
					id: 'text_title',
					max: 0,
					min: 1,
					name: 'title',
					pattern: '',
					presentable: true,
					primaryKey: false,
					required: true,
					system: false,
					type: 'text'
				},
				{
					autogeneratePattern: '',
					hidden: false,
					id: 'text_description',
					max: 0,
					min: 0,
					name: 'description',
					pattern: '',
					presentable: false,
					primaryKey: false,
					required: false,
					system: false,
					type: 'text'
				},
				{
					hidden: false,
					id: 'number_durationMinutes',
					max: null,
					min: 0,
					name: 'durationMinutes',
					onlyInt: false,
					presentable: false,
					required: true,
					system: false,
					type: 'number'
				},
				{
					hidden: false,
					id: 'select_tags',
					maxSelect: 12,
					name: 'tags',
					presentable: false,
					required: false,
					system: false,
					type: 'select',
					values: [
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
					]
				},
				{
					hidden: false,
					id: 'file_imageUrl',
					maxSelect: 1,
					maxSize: 5242880,
					mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
					name: 'imageUrl',
					presentable: false,
					protected: false,
					required: false,
					system: false,
					thumbs: [],
					type: 'file'
				},
				{
					hidden: false,
					id: 'number_servings',
					max: null,
					min: 1,
					name: 'servings',
					onlyInt: false,
					presentable: false,
					required: true,
					system: false,
					type: 'number'
				},
				{
					hidden: false,
					id: 'json_ingredients',
					maxSize: 2000000,
					name: 'ingredients',
					presentable: false,
					required: false,
					system: false,
					type: 'json'
				},
				{
					hidden: false,
					id: 'json_steps',
					maxSize: 2000000,
					name: 'steps',
					presentable: false,
					required: false,
					system: false,
					type: 'json'
				},
				{
					cascadeDelete: false,
					collectionId: '_pb_users_auth_',
					hidden: false,
					id: 'relation_author',
					maxSelect: 1,
					minSelect: 1,
					name: 'author',
					presentable: false,
					required: true,
					system: false,
					type: 'relation'
				},
				{
					hidden: false,
					id: 'bool_isPrivate',
					name: 'isPrivate',
					presentable: false,
					required: false,
					system: false,
					type: 'bool'
				},
				{
					hidden: false,
					id: 'autodate_created',
					name: 'created',
					onCreate: true,
					onUpdate: false,
					presentable: false,
					system: false,
					type: 'autodate'
				},
				{
					hidden: false,
					id: 'autodate_updated',
					name: 'updated',
					onCreate: true,
					onUpdate: true,
					presentable: false,
					system: false,
					type: 'autodate'
				}
			],
			id: 'pbc_recipes',
			indexes: [],
			listRule: 'isPrivate = false || author = @request.auth.id',
			name: 'recipes',
			system: false,
			type: 'base',
			updateRule: 'author = @request.auth.id',
			viewRule: 'isPrivate = false || author = @request.auth.id'
		});

		return app.save(collection);
	},
	(app) => {
		const collection = app.findCollectionByNameOrId('pbc_recipes');

		return app.delete(collection);
	}
);
