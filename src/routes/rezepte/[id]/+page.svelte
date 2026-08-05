<script lang="ts">
	import { resolve } from '$app/paths';
	import { recipeImageUrl } from '$lib/image';
	import { scaleAmount } from '$lib/recipe-math';
	import { getUser } from '$lib/auth.svelte';
	import Button from '$lib/components/Button.svelte';
	import TagPill from '$lib/components/TagPill.svelte';
	import CompassMotif from '$lib/components/CompassMotif.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const recipe = $derived(data.recipe);
	const imageUrl = $derived(recipeImageUrl(recipe));
	const isFavorite = $derived(getUser()?.favoriteRecipes.includes(recipe.id) ?? false);

	let currentServings = $state(recipe.servings);
</script>

<svelte:head>
	<title>{recipe.title} — Kochkompass</title>
</svelte:head>

<div
	class="relative flex min-h-[22rem] items-end overflow-hidden bg-cover bg-center {imageUrl
		? ''
		: 'to-surface-900 bg-gradient-to-b from-surface-700'}"
	style={imageUrl
		? `background-image: linear-gradient(to top, oklch(16% 0.02 165 / 0.95), oklch(16% 0.02 165 / 0.3)), url('${imageUrl}')`
		: ''}
>
	{#if !imageUrl}
		<div
			class="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-500/15 blur-3xl"
		></div>
		<CompassMotif
			size={128}
			class="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] opacity-70"
		/>
		<div
			class="pointer-events-none absolute inset-0 bg-gradient-to-t from-base-950/95 via-base-950/20 to-transparent"
		></div>
	{/if}
	<div class="mx-auto w-full max-w-5xl px-6 py-10">
		<div class="mb-3 flex flex-wrap gap-2">
			{#each recipe.tags as tag (tag)}
				<TagPill {tag} />
			{/each}
			{#if recipe.isPrivate}
				<span
					class="inline-flex items-center gap-1 rounded-[var(--radius-pill)] bg-surface-700 px-3 py-1 text-xs font-medium tracking-wide text-text-300 uppercase"
				>
					<Icon name="lock" size={12} />
					Privat
				</span>
			{/if}
		</div>
		<h1 class="text-3xl font-bold text-text-100 sm:text-4xl">{recipe.title}</h1>
		<div class="mt-2 flex flex-wrap items-center gap-3 text-sm text-text-300">
			<span class="inline-flex items-center gap-1">
				<Icon name="clock" size={16} />
				{recipe.durationMinutes} Minuten
			</span>
			{#if recipe.expand?.author}
				<span>•</span>
				<span>von {recipe.expand.author.username}</span>
			{/if}
		</div>
		<div class="mt-6 flex flex-wrap gap-3">
			<Button href={resolve('/rezepte/[id]/kochen', { id: recipe.id })}>
				<Icon name="chef-hat" size={18} />
				Jetzt kochen!
			</Button>
			{#if getUser()}
				<form method="POST" action="?/toggleFavorite">
					<Button type="submit" variant={isFavorite ? 'secondary' : 'ghost'}>
						<Icon name={isFavorite ? 'heart-filled' : 'heart'} size={18} />
						{isFavorite ? 'Gemerkt' : 'Merken'}
					</Button>
				</form>
			{/if}
			{#if data.isOwner}
				<Button href={resolve('/rezepte/[id]/bearbeiten', { id: recipe.id })} variant="ghost">
					<Icon name="pencil" size={18} />
					Bearbeiten
				</Button>
				<form
					method="POST"
					action="?/delete"
					onsubmit={(e) => {
						if (!confirm('Rezept wirklich löschen?')) e.preventDefault();
					}}
				>
					<Button type="submit" variant="danger">
						<Icon name="trash" size={18} />
						Löschen
					</Button>
				</form>
			{/if}
		</div>
	</div>
</div>

<div class="mx-auto grid max-w-5xl gap-8 px-6 py-10 md:grid-cols-[minmax(0,20rem)_1fr]">
	<aside class="space-y-4">
		<div
			class="card-glow rounded-[var(--radius-card)] bg-surface-800 p-5 shadow-[var(--shadow-card)]"
		>
			<div class="mb-4 flex items-center justify-between gap-4">
				<h2 class="text-lg font-bold text-text-100">Zutaten</h2>
				<div class="flex items-center gap-2">
					<button
						type="button"
						class="h-8 w-8 rounded-full bg-surface-700 text-text-100"
						onclick={() => (currentServings = Math.max(1, currentServings - 1))}
					>
						−
					</button>
					<span class="w-14 text-center text-sm text-text-300">{currentServings} Pers.</span>
					<button
						type="button"
						class="h-8 w-8 rounded-full bg-surface-700 text-text-100"
						onclick={() => (currentServings = currentServings + 1)}
					>
						+
					</button>
				</div>
			</div>
			{#if recipe.ingredients.length}
				<ul class="space-y-2 text-text-300">
					{#each recipe.ingredients as ingredient (ingredient.name)}
						<li>
							{#if ingredient.amount !== null}
								<strong class="text-text-100">
									{scaleAmount(ingredient.amount, recipe.servings, currentServings)?.toFixed(1)}
									{ingredient.unit}
								</strong>
							{/if}
							{ingredient.name}
						</li>
					{/each}
				</ul>
			{:else}
				<p class="text-text-500">Keine Zutaten eingetragen.</p>
			{/if}
		</div>
	</aside>

	<main class="space-y-4">
		<h2 class="text-lg font-bold text-text-100">Zubereitung</h2>
		{#if recipe.steps.length}
			{#each recipe.steps as step, i (i)}
				<div
					class="card-glow flex gap-4 rounded-[var(--radius-card)] bg-surface-800 p-5 shadow-[var(--shadow-card)]"
				>
					<div
						class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-glow-500 text-sm font-bold text-base-950"
					>
						{i + 1}
					</div>
					<p class="text-text-300">{step.instruction}</p>
				</div>
			{/each}
		{:else}
			<p class="text-text-500">Keine Schritte eingetragen.</p>
		{/if}
	</main>
</div>
