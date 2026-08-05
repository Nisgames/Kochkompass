<script lang="ts">
	import { resolve } from '$app/paths';
	import { goto } from '$app/navigation';
	import { SvelteURLSearchParams } from 'svelte/reactivity';
	import { RECIPE_TAGS } from '$lib/types';
	import RecipeCard from '$lib/components/RecipeCard.svelte';
	import TagPill from '$lib/components/TagPill.svelte';
	import CompassMotif from '$lib/components/CompassMotif.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	function toggleTag(tag: string) {
		const nextTags = data.tags.includes(tag)
			? data.tags.filter((t) => t !== tag)
			: [...data.tags, tag];
		const params = new SvelteURLSearchParams();
		if (data.q) params.set('q', data.q);
		for (const t of nextTags) params.append('tags', t);
		goto(resolve(`/?${params.toString()}`));
	}
</script>

<svelte:head>
	<title>Kochkompass</title>
</svelte:head>

<div class="mx-auto max-w-5xl px-6 py-10">
	<div class="relative flex flex-col items-center gap-4 py-8 text-center sm:py-12">
		<div
			class="pointer-events-none absolute top-0 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/4 rounded-full bg-glow-500/20 blur-3xl"
		></div>
		<CompassMotif size={112} class="relative" />
		<h1 class="relative text-4xl font-black tracking-tight text-text-100 sm:text-6xl">
			Finde deinen<br />nächsten Gang
		</h1>
		<p class="relative max-w-md text-text-300">
			Rezepte zum Entdecken, Kochen und Merken — mit einem Kochmodus, der dich Schritt für Schritt
			führt.
		</p>
	</div>

	<h2 class="text-xl font-bold text-text-100">Rezepte entdecken</h2>

	<div class="section-panel mt-4 p-6">
		<form method="GET" class="flex gap-3">
			<input
				type="search"
				name="q"
				value={data.q}
				placeholder="Rezept suchen…"
				class="w-full rounded-[var(--radius-control)] bg-surface-800 px-4 py-2.5 text-text-100 placeholder:text-text-500 focus:ring-2 focus:ring-glow-500 focus:outline-none"
			/>
			{#each data.tags as tag (tag)}
				<input type="hidden" name="tags" value={tag} />
			{/each}
			<button
				type="submit"
				class="rounded-[var(--radius-pill)] bg-glow-500 px-5 py-2.5 text-sm font-semibold text-base-950"
			>
				Suchen
			</button>
		</form>

		<div class="mt-4 flex flex-wrap gap-2">
			{#each RECIPE_TAGS as tag (tag)}
				<TagPill
					{tag}
					interactive
					active={data.tags.includes(tag)}
					onclick={() => toggleTag(tag)}
				/>
			{/each}
		</div>
	</div>

	{#if data.recipes.length}
		<div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each data.recipes as recipe (recipe.id)}
				<RecipeCard {recipe} />
			{/each}
		</div>
	{:else}
		<div class="mt-16 flex flex-col items-center gap-4 text-center">
			<p class="text-5xl">🧭</p>
			<p class="text-text-300">Keine Rezepte gefunden.</p>
			<a href={resolve('/')} class="text-glow-400 underline">Filter zurücksetzen</a>
		</div>
	{/if}
</div>
