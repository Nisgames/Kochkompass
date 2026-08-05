<script lang="ts">
	import { resolve } from '$app/paths';
	import { stepIngredients } from '$lib/recipe-math';
	import Icon from '$lib/components/Icon.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const recipe = $derived(data.recipe);

	let stepIndex = $state(0);
	let showAllIngredients = $state(false);

	const step = $derived(recipe.steps[stepIndex]);
	const isFirstStep = $derived(stepIndex === 0);
	const isLastStep = $derived(stepIndex === recipe.steps.length - 1);
	const currentStepIngredients = $derived(stepIngredients(step, recipe.ingredients));

	function goToStep(next: number) {
		const clamped = Math.max(0, Math.min(recipe.steps.length - 1, next));
		if (clamped === stepIndex) return;
		if (document.startViewTransition) {
			document.startViewTransition(() => {
				stepIndex = clamped;
			});
		} else {
			stepIndex = clamped;
		}
	}

	let touchStartX: number | null = null;

	function onPointerDown(event: PointerEvent) {
		touchStartX = event.clientX;
	}

	function onPointerUp(event: PointerEvent) {
		if (touchStartX === null) return;
		const deltaX = event.clientX - touchStartX;
		touchStartX = null;
		const SWIPE_THRESHOLD = 60;
		if (deltaX > SWIPE_THRESHOLD) {
			goToStep(stepIndex - 1);
		} else if (deltaX < -SWIPE_THRESHOLD) {
			goToStep(stepIndex + 1);
		}
	}

	let wakeLock: WakeLockSentinel | null = null;

	async function acquireWakeLock() {
		try {
			wakeLock = await navigator.wakeLock?.request('screen');
		} catch {
			wakeLock = null;
		}
	}

	function onVisibilityChange() {
		if (document.visibilityState === 'visible') {
			acquireWakeLock();
		}
	}

	$effect(() => {
		acquireWakeLock();
		document.addEventListener('visibilitychange', onVisibilityChange);
		return () => {
			document.removeEventListener('visibilitychange', onVisibilityChange);
			wakeLock?.release();
			wakeLock = null;
		};
	});
</script>

<svelte:head>
	<title>Kochen: {recipe.title} — Kochkompass</title>
</svelte:head>

<div
	class="relative flex min-h-screen flex-col overflow-hidden bg-base-950 px-6 py-8"
	role="group"
	aria-label="Kochmodus-Schritte"
	onpointerdown={onPointerDown}
	onpointerup={onPointerUp}
>
	<div
		class="pointer-events-none absolute top-0 left-1/2 h-72 w-[min(40rem,90vw)] -translate-x-1/2 -translate-y-1/3 rounded-full bg-glow-500/20 blur-3xl"
	></div>
	<div class="flex items-center justify-between">
		<a
			href={resolve('/rezepte/[id]', { id: recipe.id })}
			class="inline-flex items-center gap-1 text-text-500"
		>
			<Icon name="close" size={16} />
			Beenden
		</a>
		<span class="text-sm text-text-500">{stepIndex + 1} / {recipe.steps.length}</span>
	</div>

	<div class="my-2 h-1 w-full rounded-full bg-surface-800">
		<div
			class="h-1 rounded-full bg-glow-500 transition-all"
			style="width: {((stepIndex + 1) / recipe.steps.length) * 100}%"
		></div>
	</div>

	{#if currentStepIngredients.length}
		<div class="mt-4 flex flex-wrap gap-2">
			{#each currentStepIngredients as ingredient (ingredient.name)}
				<span class="rounded-[var(--radius-pill)] bg-surface-800 px-3 py-1 text-sm text-text-300">
					{#if ingredient.amount !== null}
						<strong class="text-text-100">{ingredient.amount} {ingredient.unit}</strong>
					{/if}
					{ingredient.name}
				</span>
			{/each}
		</div>
	{/if}

	<div class="flex flex-1 items-center justify-center py-8">
		<div
			class="card-glow w-full max-w-2xl rounded-[var(--radius-card)] bg-surface-800 px-6 py-12 text-center shadow-[var(--shadow-card)]"
		>
			<p class="text-2xl font-semibold text-text-100 sm:text-3xl">{step?.instruction}</p>
		</div>
	</div>

	<div class="flex items-center justify-between gap-4">
		<button
			type="button"
			onclick={() => goToStep(stepIndex - 1)}
			class="rounded-[var(--radius-pill)] bg-surface-800 px-5 py-3 text-text-100"
			class:invisible={isFirstStep}
		>
			← Zurück
		</button>
		<button
			type="button"
			onclick={() => (showAllIngredients = true)}
			class="text-sm text-text-500 underline"
		>
			Alle Zutaten
		</button>
		{#if isLastStep}
			<span
				class="inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-glow-500 px-5 py-3 font-semibold text-base-950"
			>
				<Icon name="check" size={18} />
				Guten Appetit!
			</span>
		{:else}
			<button
				type="button"
				onclick={() => goToStep(stepIndex + 1)}
				class="rounded-[var(--radius-pill)] bg-glow-500 px-5 py-3 font-semibold text-base-950"
			>
				Weiter →
			</button>
		{/if}
	</div>
</div>

{#if showAllIngredients}
	<div class="fixed inset-0 z-50 flex items-end">
		<button
			type="button"
			aria-label="Schließen"
			class="absolute inset-0 bg-base-950/80"
			onclick={() => (showAllIngredients = false)}
		></button>
		<div
			class="relative max-h-[70vh] w-full overflow-y-auto rounded-t-[var(--radius-card)] bg-surface-800 p-6"
		>
			<h2 class="mb-4 text-lg font-bold text-text-100">Alle Zutaten</h2>
			<ul class="space-y-2 text-text-300">
				{#each recipe.ingredients as ingredient (ingredient.name)}
					<li>
						{#if ingredient.amount !== null}
							<strong class="text-text-100">{ingredient.amount} {ingredient.unit}</strong>
						{/if}
						{ingredient.name}
					</li>
				{/each}
			</ul>
			<button
				type="button"
				onclick={() => (showAllIngredients = false)}
				class="mt-4 w-full rounded-[var(--radius-pill)] bg-surface-700 py-2.5 text-text-100"
			>
				Schließen
			</button>
		</div>
	</div>
{/if}
