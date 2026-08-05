<script lang="ts">
	import type { Recipe } from '$lib/types';
	import { recipeImageUrl } from '$lib/image';
	import TagPill from './TagPill.svelte';
	import CompassMotif from './CompassMotif.svelte';
	import { resolve } from '$app/paths';

	interface Props {
		recipe: Recipe;
	}

	let { recipe }: Props = $props();

	const imageUrl = $derived(recipeImageUrl(recipe));
</script>

<a
	href={resolve('/rezepte/[id]', { id: recipe.id })}
	class="card-glow group block overflow-hidden rounded-[var(--radius-card)] bg-surface-800 shadow-[var(--shadow-card-3d)] transition hover:shadow-[var(--shadow-card-3d-hover)]"
>
	<div class="relative aspect-video w-full overflow-hidden bg-surface-700">
		{#if imageUrl}
			<div
				class="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-base-950/70 via-transparent to-glow-500/10"
			></div>
			<img
				src={imageUrl}
				alt={recipe.title}
				class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
			/>
		{:else}
			<div
				class="relative flex h-full w-full items-center justify-center bg-gradient-to-b from-surface-700 to-surface-800"
			>
				<div
					class="pointer-events-none absolute top-1/2 left-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-500/15 blur-2xl"
				></div>
				<CompassMotif size={64} class="relative opacity-90" />
			</div>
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
