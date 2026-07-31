<script lang="ts">
	import { resolve } from '$app/paths';
	import Button from '$lib/components/Button.svelte';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head>
	<title>Anmelden — Kochkompass</title>
</svelte:head>

<div class="mx-auto max-w-md px-6 py-16">
	<h1 class="text-3xl font-bold text-text-100">Anmelden</h1>

	<form method="POST" class="section-panel mt-6 space-y-4 p-6">
		{#if form?.message}
			<p class="text-danger-500">{form.message}</p>
		{/if}
		<div>
			<label for="email" class="mb-1 block text-sm text-text-300">E-Mail</label>
			<input
				id="email"
				name="email"
				type="email"
				required
				value={form?.email ?? ''}
				class="w-full rounded-[var(--radius-control)] bg-surface-800 px-4 py-2.5 text-text-100 placeholder:text-text-500 focus:ring-2 focus:ring-glow-500 focus:outline-none"
			/>
		</div>
		<div>
			<label for="password" class="mb-1 block text-sm text-text-300">Passwort</label>
			<input
				id="password"
				name="password"
				type="password"
				required
				class="w-full rounded-[var(--radius-control)] bg-surface-800 px-4 py-2.5 text-text-100 focus:ring-2 focus:ring-glow-500 focus:outline-none"
			/>
		</div>
		<Button type="submit">Anmelden</Button>
	</form>

	<p class="mt-4 text-sm text-text-500">
		Noch kein Konto? <a href={resolve('/registrieren')} class="text-glow-400 underline"
			>Registrieren</a
		>
	</p>
</div>
