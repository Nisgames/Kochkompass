<script lang="ts">
	import RecipeForm from '$lib/components/RecipeForm.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.recipe.title} bearbeiten — Kochkompass</title>
</svelte:head>

<div class="mx-auto max-w-3xl px-6 py-10">
	<h1 class="text-3xl font-bold text-text-100">Rezept bearbeiten</h1>
	<div class="mt-6">
		<RecipeForm recipe={data.recipe} formAction="?/update" {form} />
	</div>
</div>
