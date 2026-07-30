<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { resolve } from '$app/paths';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="flex min-h-screen flex-col">
	<header class="border-b border-surface-800/60">
		<nav class="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
			<a href={resolve('/')} class="text-lg font-bold tracking-tight text-text-100">
				Kochkompass
			</a>
		</nav>
	</header>
	<main class="flex-1">
		{@render children()}
	</main>
</div>
