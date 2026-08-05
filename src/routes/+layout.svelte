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
	<header class="relative z-10 border-b border-surface-800/60 bg-base-950/80 backdrop-blur-sm">
		<nav class="relative mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
			<a href={resolve('/')} class="text-lg font-bold tracking-tight text-text-100">
				Kochkompass
			</a>
			<div class="flex flex-wrap items-center justify-end gap-5 sm:gap-6">
				{#if data.user}
					<a
						href={resolve('/rezepte/neu')}
						class="text-sm font-medium text-text-300 transition hover:text-text-100"
					>
						Neues Rezept
					</a>
					<a
						href={resolve('/favoriten')}
						class="text-sm font-medium text-text-300 transition hover:text-text-100"
					>
						Favoriten
					</a>
					<a
						href={resolve('/profil')}
						class="text-sm font-medium text-text-300 transition hover:text-text-100"
					>
						{data.user.username}
					</a>
					<form method="POST" action={resolve('/logout')}>
						<Button type="submit" variant="ghost">Abmelden</Button>
					</form>
				{:else}
					<a
						href={resolve('/login')}
						class="text-sm font-medium text-text-300 transition hover:text-text-100"
					>
						Anmelden
					</a>
					<Button href={resolve('/registrieren')}>Registrieren</Button>
				{/if}
			</div>
		</nav>
	</header>
	<main class="flex-1">
		{@render children()}
	</main>
</div>
