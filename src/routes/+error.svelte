<script lang="ts">
	import { page } from '$app/state';
	import Button from '$lib/components/Button.svelte';
	import IconBadge from '$lib/components/IconBadge.svelte';
	import { resolve } from '$app/paths';
</script>

<div class="mx-auto flex max-w-md flex-col items-center gap-4 px-6 py-24 text-center">
	<IconBadge name="compass" size={72} />
	<h1 class="text-2xl font-bold text-text-100">
		{page.status === 404 ? 'Seite nicht gefunden' : 'Etwas ist schiefgelaufen'}
	</h1>
	<p class="text-text-500">
		{page.error?.message ?? 'Bitte versuche es später erneut.'}
	</p>
	<Button href={resolve('/')}>Zurück zur Übersicht</Button>
</div>
