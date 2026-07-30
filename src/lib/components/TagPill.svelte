<script lang="ts">
	interface Props {
		tag: string;
		active?: boolean;
		interactive?: boolean;
		onclick?: () => void;
	}

	let { tag, active = false, interactive = false, onclick }: Props = $props();

	const base =
		'inline-flex items-center rounded-[var(--radius-pill)] px-3 py-1 text-xs font-medium uppercase tracking-wide transition';
	const activeClasses = 'bg-glow-500 text-base-950';
	const inactiveClasses = 'bg-surface-700 text-text-300';
</script>

{#if interactive}
	<button type="button" {onclick} class="{base} {active ? activeClasses : inactiveClasses}">
		{tag}
	</button>
{:else}
	<span class="{base} {active ? activeClasses : inactiveClasses}">
		{tag}
	</span>
{/if}
