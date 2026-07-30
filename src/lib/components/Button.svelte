<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ResolvedPathname } from '$app/types';

	interface Props {
		variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
		href?: ResolvedPathname;
		type?: 'button' | 'submit';
		disabled?: boolean;
		children: Snippet;
		onclick?: () => void;
	}

	let {
		variant = 'primary',
		href,
		type = 'button',
		disabled = false,
		children,
		onclick
	}: Props = $props();

	const variantClasses: Record<string, string> = {
		primary: 'bg-glow-500 text-base-950 shadow-[var(--shadow-glow)] hover:bg-glow-400',
		secondary: 'bg-surface-700 text-text-100 hover:bg-surface-800',
		ghost: 'bg-transparent text-text-300 hover:text-text-100 ring-1 ring-surface-700',
		danger: 'bg-danger-500 text-base-950 hover:opacity-90'
	};

	const base =
		'inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] px-5 py-2.5 text-sm font-semibold transition disabled:opacity-50 disabled:pointer-events-none';
</script>

{#if href}
	<a {href} class="{base} {variantClasses[variant]}">
		{@render children()}
	</a>
{:else}
	<button {type} {disabled} {onclick} class="{base} {variantClasses[variant]}">
		{@render children()}
	</button>
{/if}
