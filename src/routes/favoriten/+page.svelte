<script lang="ts">
	import { resolve } from '$app/paths';
	import RecipeCard from '$lib/components/RecipeCard.svelte';
	import IconBadge from '$lib/components/IconBadge.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Meine Favoriten — Kochkompass</title>
</svelte:head>

<div class="mx-auto max-w-5xl px-6 py-10">
	<h1 class="text-3xl font-bold text-text-100">Meine Favoriten</h1>

	{#if data.recipes.length}
		<div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each data.recipes as recipe (recipe.id)}
				<RecipeCard {recipe} />
			{/each}
		</div>
	{:else}
		<div class="mt-16 flex flex-col items-center gap-4 text-center">
			<IconBadge name="heart" size={72} />
			<p class="text-text-300">Noch keine Favoriten gemerkt.</p>
			<a href={resolve('/')} class="text-glow-400 underline">Rezepte entdecken</a>
		</div>
	{/if}
</div>
