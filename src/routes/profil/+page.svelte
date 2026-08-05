<script lang="ts">
	import { resolve } from '$app/paths';
	import { userAvatarUrl } from '$lib/image';
	import Button from '$lib/components/Button.svelte';
	import RecipeCard from '$lib/components/RecipeCard.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import IconBadge from '$lib/components/IconBadge.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	let avatarPreviewUrl = $state<string | null>(userAvatarUrl(data.user));
	let removeAvatar = $state(false);

	function onAvatarChange(event: Event) {
		const input = event.currentTarget as HTMLInputElement;
		const file = input.files?.[0];
		if (!file) return;

		if (avatarPreviewUrl?.startsWith('blob:')) URL.revokeObjectURL(avatarPreviewUrl);
		avatarPreviewUrl = URL.createObjectURL(file);
		removeAvatar = false;
	}

	function clearAvatar() {
		if (avatarPreviewUrl?.startsWith('blob:')) URL.revokeObjectURL(avatarPreviewUrl);
		avatarPreviewUrl = null;
		removeAvatar = true;
	}

	const inputClasses =
		'w-full rounded-[var(--radius-control)] bg-surface-800 px-4 py-2.5 text-text-100 placeholder:text-text-500 focus:ring-2 focus:ring-glow-500 focus:outline-none';
</script>

<svelte:head>
	<title>Mein Profil — Kochkompass</title>
</svelte:head>

<div class="mx-auto max-w-3xl space-y-8 px-6 py-10">
	<h1 class="text-3xl font-bold text-text-100">Mein Profil</h1>

	<form method="POST" action="?/updateProfile" enctype="multipart/form-data">
		<div class="section-panel space-y-4 p-6">
			<h2 class="text-lg font-bold text-text-100">Profilbild &amp; Benutzername</h2>
			{#if form?.profileError}
				<p class="text-danger-500">{form.profileError}</p>
			{/if}
			{#if form?.profileMessage}
				<p class="text-glow-400">{form.profileMessage}</p>
			{/if}

			<div class="flex items-center gap-4">
				<div
					class="card-glow flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-700"
				>
					{#if avatarPreviewUrl}
						<img src={avatarPreviewUrl} alt="Profilbild" class="h-full w-full object-cover" />
					{:else}
						<Icon name="chef-hat" size={32} class="text-text-500" />
					{/if}
				</div>
				<div class="space-y-2">
					<input
						id="avatar"
						name="avatar"
						type="file"
						accept="image/jpeg,image/png,image/webp"
						class="block text-sm text-text-300"
						onchange={onAvatarChange}
					/>
					{#if userAvatarUrl(data.user) && !removeAvatar}
						<button
							type="button"
							onclick={clearAvatar}
							class="text-sm text-text-500 underline hover:text-text-300"
						>
							Profilbild entfernen
						</button>
					{/if}
				</div>
			</div>
			<input type="hidden" name="removeAvatar" value={removeAvatar ? 'true' : ''} />

			<div>
				<label for="username" class="mb-1 block text-sm text-text-300">Benutzername</label>
				<input
					id="username"
					name="username"
					type="text"
					required
					minlength="3"
					maxlength="32"
					value={data.user.username}
					class={inputClasses}
				/>
			</div>

			<Button type="submit">Speichern</Button>
		</div>
	</form>

	<form method="POST" action="?/updatePassword">
		<div class="section-panel space-y-4 p-6">
			<h2 class="text-lg font-bold text-text-100">Passwort ändern</h2>
			{#if form?.passwordError}
				<p class="text-danger-500">{form.passwordError}</p>
			{/if}
			{#if form?.passwordMessage}
				<p class="text-glow-400">{form.passwordMessage}</p>
			{/if}

			<div>
				<label for="oldPassword" class="mb-1 block text-sm text-text-300">Aktuelles Passwort</label>
				<input id="oldPassword" name="oldPassword" type="password" required class={inputClasses} />
			</div>
			<div>
				<label for="password" class="mb-1 block text-sm text-text-300">Neues Passwort</label>
				<input
					id="password"
					name="password"
					type="password"
					required
					minlength="8"
					class={inputClasses}
				/>
			</div>
			<div>
				<label for="passwordConfirm" class="mb-1 block text-sm text-text-300"
					>Neues Passwort bestätigen</label
				>
				<input
					id="passwordConfirm"
					name="passwordConfirm"
					type="password"
					required
					minlength="8"
					class={inputClasses}
				/>
			</div>

			<Button type="submit">Passwort ändern</Button>
		</div>
	</form>

	<div class="space-y-4">
		<h2 class="text-xl font-bold text-text-100">Meine Rezepte</h2>
		{#if data.recipes.length}
			<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{#each data.recipes as recipe (recipe.id)}
					<RecipeCard {recipe} />
				{/each}
			</div>
		{:else}
			<div class="flex flex-col items-center gap-4 py-16 text-center">
				<IconBadge name="chef-hat" size={72} />
				<p class="text-text-300">Noch keine eigenen Rezepte erstellt.</p>
				<a href={resolve('/rezepte/neu')} class="text-glow-400 underline">Rezept erstellen</a>
			</div>
		{/if}
	</div>
</div>
