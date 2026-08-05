<script lang="ts">
	import { RECIPE_TAGS } from '$lib/types';
	import type { Ingredient, Recipe, RecipeStep } from '$lib/types';
	import { recipeImageUrl } from '$lib/image';
	import Button from './Button.svelte';
	import TagPill from './TagPill.svelte';
	import Icon from './Icon.svelte';

	interface Props {
		recipe?: Recipe;
		formAction: string;
		form?: { message?: string } | null;
	}

	let { recipe, formAction, form }: Props = $props();

	const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
	const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

	const existingImageUrl = recipe ? recipeImageUrl(recipe) : null;

	let imagePreviewUrl = $state<string | null>(existingImageUrl);
	let imageError = $state('');
	let removeImage = $state(false);
	let selectedNewFile = $state(false);

	$effect(() => {
		return () => {
			if (selectedNewFile && imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl);
		};
	});

	function onImageChange(event: Event) {
		const input = event.currentTarget as HTMLInputElement;
		const file = input.files?.[0];
		if (!file) return;

		if (file.size > MAX_IMAGE_SIZE) {
			imageError = 'Bild ist zu groß (max. 5 MB).';
			input.value = '';
			return;
		}
		if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
			imageError = 'Nicht unterstütztes Bildformat.';
			input.value = '';
			return;
		}

		imageError = '';
		if (selectedNewFile && imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl);
		imagePreviewUrl = URL.createObjectURL(file);
		selectedNewFile = true;
		removeImage = false;
	}

	function toggleRemoveImage(checked: boolean) {
		removeImage = checked;
		imagePreviewUrl = checked ? null : existingImageUrl;
	}

	let title = $state(recipe?.title ?? '');
	let description = $state(recipe?.description ?? '');
	let durationMinutes = $state(recipe?.durationMinutes ?? 30);
	let servings = $state(recipe?.servings ?? 4);
	let isPrivate = $state(recipe?.isPrivate ?? false);
	let selectedTags = $state<string[]>(recipe?.tags ? [...recipe.tags] : []);
	let ingredients = $state<Ingredient[]>(
		recipe?.ingredients?.length ? structuredClone(recipe.ingredients) : []
	);
	let steps = $state<RecipeStep[]>(recipe?.steps?.length ? structuredClone(recipe.steps) : []);

	function toggleTag(tag: string) {
		selectedTags = selectedTags.includes(tag)
			? selectedTags.filter((t) => t !== tag)
			: [...selectedTags, tag];
	}

	function addIngredient() {
		ingredients.push({ name: '', amount: null, unit: '' });
	}

	function removeIngredient(index: number) {
		ingredients.splice(index, 1);
		for (const step of steps) {
			step.ingredientIndices = step.ingredientIndices
				.filter((i) => i !== index)
				.map((i) => (i > index ? i - 1 : i));
		}
	}

	function addStep() {
		steps.push({ instruction: '', ingredientIndices: [] });
	}

	function removeStep(index: number) {
		steps.splice(index, 1);
	}

	function toggleStepIngredient(step: RecipeStep, ingredientIndex: number) {
		step.ingredientIndices = step.ingredientIndices.includes(ingredientIndex)
			? step.ingredientIndices.filter((i) => i !== ingredientIndex)
			: [...step.ingredientIndices, ingredientIndex];
	}

	const inputClasses =
		'w-full rounded-[var(--radius-control)] bg-surface-800 px-4 py-2.5 text-text-100 placeholder:text-text-500 focus:ring-2 focus:ring-glow-500 focus:outline-none';
	const fieldClasses = inputClasses.replace('w-full ', '');
</script>

<form method="POST" action={formAction} enctype="multipart/form-data" class="space-y-8">
	{#if form?.message}
		<p class="text-danger-500">{form.message}</p>
	{/if}

	<div class="section-panel space-y-4 p-6">
		<div>
			<label for="title" class="mb-1 block text-sm text-text-300">Titel</label>
			<input id="title" name="title" type="text" required bind:value={title} class={inputClasses} />
		</div>
		<div>
			<label for="description" class="mb-1 block text-sm text-text-300">Beschreibung</label>
			<textarea
				id="description"
				name="description"
				rows="3"
				bind:value={description}
				class={inputClasses}></textarea>
		</div>
		<div class="grid grid-cols-2 gap-4">
			<div>
				<label for="durationMinutes" class="mb-1 block text-sm text-text-300">Dauer (Minuten)</label
				>
				<input
					id="durationMinutes"
					name="durationMinutes"
					type="number"
					min="1"
					required
					bind:value={durationMinutes}
					class={inputClasses}
				/>
			</div>
			<div>
				<label for="servings" class="mb-1 block text-sm text-text-300">Portionen</label>
				<input
					id="servings"
					name="servings"
					type="number"
					min="1"
					required
					bind:value={servings}
					class={inputClasses}
				/>
			</div>
		</div>
		<div>
			<label for="imageUrl" class="mb-1 block text-sm text-text-300">Bild</label>
			{#if imagePreviewUrl}
				<div
					class="card-glow mb-2 aspect-video w-full max-w-xs overflow-hidden rounded-[var(--radius-card)] bg-surface-800"
				>
					<img src={imagePreviewUrl} alt="Vorschau" class="h-full w-full object-cover" />
				</div>
			{/if}
			<input
				id="imageUrl"
				name="imageUrl"
				type="file"
				accept="image/jpeg,image/png,image/webp"
				class="w-full text-sm text-text-300"
				onchange={onImageChange}
			/>
			{#if imageError}
				<p class="mt-1 text-sm text-danger-500">{imageError}</p>
			{/if}
			{#if existingImageUrl && !selectedNewFile}
				<label class="mt-2 flex items-center gap-2 text-sm text-text-300">
					<input
						type="checkbox"
						checked={removeImage}
						onchange={(e) => toggleRemoveImage(e.currentTarget.checked)}
					/>
					Bild entfernen
				</label>
			{/if}
			<input type="hidden" name="removeImage" value={removeImage ? 'true' : ''} />
		</div>
		<label class="flex items-center gap-2 text-sm text-text-300">
			<input type="checkbox" name="isPrivate" bind:checked={isPrivate} />
			Privates Rezept
		</label>
		<div>
			<span class="mb-1 block text-sm text-text-300">Tags</span>
			<div class="flex flex-wrap gap-2">
				{#each RECIPE_TAGS as tag (tag)}
					<TagPill
						{tag}
						interactive
						active={selectedTags.includes(tag)}
						onclick={() => toggleTag(tag)}
					/>
				{/each}
			</div>
			{#each selectedTags as tag (tag)}
				<input type="hidden" name="tags" value={tag} />
			{/each}
		</div>
	</div>

	<div class="section-panel space-y-4 p-6">
		<h2 class="text-lg font-bold text-text-100">Zutaten</h2>
		{#each ingredients as ingredient, i (i)}
			<div class="flex gap-2">
				<input
					type="text"
					placeholder="Name"
					bind:value={ingredient.name}
					class="{fieldClasses} flex-1"
				/>
				<input
					type="number"
					placeholder="Menge"
					bind:value={ingredient.amount}
					class="{fieldClasses} w-24"
				/>
				<input
					type="text"
					placeholder="Einheit"
					bind:value={ingredient.unit}
					class="{fieldClasses} w-24"
				/>
				<button
					type="button"
					onclick={() => removeIngredient(i)}
					class="rounded-[var(--radius-pill)] bg-surface-700 px-3 text-text-300"
					aria-label="Zutat entfernen"
				>
					<Icon name="close" size={16} />
				</button>
			</div>
		{/each}
		<Button type="button" variant="secondary" onclick={addIngredient}>+ Zutat</Button>
	</div>

	<div class="section-panel space-y-4 p-6">
		<h2 class="text-lg font-bold text-text-100">Zubereitung</h2>
		{#each steps as step, i (i)}
			<div class="space-y-2 rounded-[var(--radius-card)] bg-surface-800 p-4">
				<div class="flex items-start gap-2">
					<span
						class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-glow-500 text-sm font-bold text-base-950"
					>
						{i + 1}
					</span>
					<textarea
						placeholder="Anweisung"
						rows="2"
						bind:value={step.instruction}
						class="{fieldClasses} flex-1"></textarea>
					<button
						type="button"
						onclick={() => removeStep(i)}
						class="rounded-[var(--radius-pill)] bg-surface-700 px-3 text-text-300"
						aria-label="Schritt entfernen"
					>
						<Icon name="close" size={16} />
					</button>
				</div>
				{#if ingredients.length}
					<div class="flex flex-wrap gap-2 pl-10">
						{#each ingredients as ingredient, ingredientIndex (ingredientIndex)}
							<label
								class="flex items-center gap-1 rounded-[var(--radius-pill)] bg-surface-700 px-3 py-1 text-xs text-text-300"
							>
								<input
									type="checkbox"
									checked={step.ingredientIndices.includes(ingredientIndex)}
									onchange={() => toggleStepIngredient(step, ingredientIndex)}
								/>
								{ingredient.name || '(unbenannt)'}
							</label>
						{/each}
					</div>
				{/if}
			</div>
		{/each}
		<Button type="button" variant="secondary" onclick={addStep}>+ Schritt</Button>
	</div>

	<input type="hidden" name="ingredients" value={JSON.stringify(ingredients)} />
	<input type="hidden" name="steps" value={JSON.stringify(steps)} />

	<Button type="submit">Speichern</Button>
</form>
