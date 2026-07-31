<script lang="ts">
	import { resolve } from '$app/paths';
	import Button from '$lib/components/Button.svelte';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head>
	<title>Registrieren — Kochkompass</title>
</svelte:head>

<div class="mx-auto max-w-md px-6 py-16">
	<h1 class="text-3xl font-bold text-text-100">Registrieren</h1>

	<form method="POST" class="section-panel mt-6 space-y-4 p-6">
		{#if form?.message}
			<p class="text-danger-500">{form.message}</p>
		{/if}
		<div>
			<label for="username" class="mb-1 block text-sm text-text-300">Benutzername</label>
			<input
				id="username"
				name="username"
				type="text"
				required
				minlength="3"
				value={form?.username ?? ''}
				class="w-full rounded-[var(--radius-control)] bg-surface-800 px-4 py-2.5 text-text-100 focus:ring-2 focus:ring-glow-500 focus:outline-none"
			/>
		</div>
		<div>
			<label for="email" class="mb-1 block text-sm text-text-300">E-Mail</label>
			<input
				id="email"
				name="email"
				type="email"
				required
				value={form?.email ?? ''}
				class="w-full rounded-[var(--radius-control)] bg-surface-800 px-4 py-2.5 text-text-100 focus:ring-2 focus:ring-glow-500 focus:outline-none"
			/>
		</div>
		<div>
			<label for="password" class="mb-1 block text-sm text-text-300">Passwort</label>
			<input
				id="password"
				name="password"
				type="password"
				required
				minlength="8"
				class="w-full rounded-[var(--radius-control)] bg-surface-800 px-4 py-2.5 text-text-100 focus:ring-2 focus:ring-glow-500 focus:outline-none"
			/>
		</div>
		<div>
			<label for="passwordConfirm" class="mb-1 block text-sm text-text-300"
				>Passwort bestätigen</label
			>
			<input
				id="passwordConfirm"
				name="passwordConfirm"
				type="password"
				required
				minlength="8"
				class="w-full rounded-[var(--radius-control)] bg-surface-800 px-4 py-2.5 text-text-100 focus:ring-2 focus:ring-glow-500 focus:outline-none"
			/>
		</div>
		<Button type="submit">Registrieren</Button>
	</form>

	<p class="mt-4 text-sm text-text-500">
		Schon ein Konto? <a href={resolve('/login')} class="text-glow-400 underline">Anmelden</a>
	</p>
</div>
