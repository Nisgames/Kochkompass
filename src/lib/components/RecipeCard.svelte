<script lang="ts">
	import type { Recipe } from '$lib/types';
	import { recipeImageUrl } from '$lib/image';
	import TagPill from './TagPill.svelte';
	import { resolve } from '$app/paths';

	interface Props {
		recipe: Recipe;
	}

	let { recipe }: Props = $props();

	const imageUrl = $derived(recipeImageUrl(recipe));
</script>

<a
	href={resolve('/rezepte/[id]', { id: recipe.id })}
	class="card-glow group block overflow-hidden rounded-[var(--radius-card)] bg-surface-800 shadow-[var(--shadow-card)] transition hover:shadow-[var(--shadow-glow)]"
>
	<div class="relative aspect-video w-full overflow-hidden bg-surface-700">
		{#if imageUrl}
			<img
				src={imageUrl}
				alt={recipe.title}
				class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
			/>
		{:else}
			<div class="flex h-full w-full items-center justify-center text-4xl">🍲</div>
		{/if}
	</div>
	<div class="space-y-3 p-5">
		<h3 class="text-lg font-bold text-text-100">{recipe.title}</h3>
		<div class="flex items-center gap-3 text-sm text-text-500">
			<span>{recipe.durationMinutes} min</span>
		</div>
		{#if recipe.tags?.length}
			<div class="flex flex-wrap gap-2">
				{#each recipe.tags as tag (tag)}
					<TagPill {tag} />
				{/each}
			</div>
		{/if}
	</div>
</a>
