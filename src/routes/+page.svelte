<script lang="ts">
	import { resolve } from '$app/paths';
	import { goto } from '$app/navigation';
	import { SvelteURLSearchParams } from 'svelte/reactivity';
	import { RECIPE_TAGS } from '$lib/types';
	import RecipeCard from '$lib/components/RecipeCard.svelte';
	import TagPill from '$lib/components/TagPill.svelte';
	import HeroScene from '$lib/components/HeroScene.svelte';
	import Icon from '$lib/components/Icon.svelte';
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

<div class="relative -mt-px min-h-[26rem] overflow-hidden sm:min-h-[30rem]">
	<div
		class="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_0%,black_78%,transparent_100%)]"
	>
		<HeroScene />
	</div>
	<div
		class="pointer-events-none absolute inset-0 bg-gradient-to-t from-base-950 via-base-950/60 to-transparent"
	></div>
</div>

<div class="relative mx-auto max-w-5xl px-6 pt-12 pb-10">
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
			<Icon name="compass" size={40} class="text-text-500" />
			<p class="text-text-300">Keine Rezepte gefunden.</p>
			<a href={resolve('/')} class="text-glow-400 underline">Filter zurücksetzen</a>
		</div>
	{/if}
</div>
