<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { resolve } from '$app/paths';
	import { pb } from '$lib/pocketbase';
	import Button from '$lib/components/Button.svelte';
	import type { RecordModel } from 'pocketbase';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();

	$effect(() => {
		pb.authStore.save(data.token, data.user as RecordModel | null);
	});
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="flex min-h-screen flex-col">
	<header class="relative overflow-hidden border-b border-surface-800/60">
		<div
			class="pointer-events-none absolute top-1/2 left-8 h-40 w-40 -translate-y-1/2 rounded-full bg-glow-500/25 blur-3xl"
		></div>
		<nav
			class="relative mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4"
		>
			<a href={resolve('/')} class="text-lg font-bold tracking-tight text-text-100">
				Kochkompass
			</a>
			<div class="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
				{#if data.user}
					<Button href={resolve('/rezepte/neu')} variant="ghost">Neues Rezept</Button>
					<Button href={resolve('/favoriten')} variant="ghost">Favoriten</Button>
					<Button href={resolve('/profil')} variant="ghost">Profil</Button>
					<span class="hidden text-sm text-text-500 sm:inline">{data.user.username}</span>
					<form method="POST" action={resolve('/logout')}>
						<Button type="submit" variant="ghost">Abmelden</Button>
					</form>
				{:else}
					<Button href={resolve('/login')} variant="ghost">Anmelden</Button>
					<Button href={resolve('/registrieren')}>Registrieren</Button>
				{/if}
			</div>
		</nav>
	</header>
	<main class="flex-1">
		{@render children()}
	</main>
</div>
