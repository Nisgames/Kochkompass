<script lang="ts">
	import Icon, { type IconName } from './Icon.svelte';

	interface Props {
		name: IconName;
		size?: number;
		variant?: 'glow' | 'surface';
		class?: string;
	}

	let { name, size = 56, variant = 'glow', class: className = '' }: Props = $props();

	const variantClasses: Record<string, string> = {
		glow: 'bg-glow-500/15 text-glow-400',
		surface: 'bg-surface-700 text-text-300'
	};
</script>

<!-- Icon inside a colored rounded badge, per STYLE.md §6 icon convention. -->
<div
	class="flex shrink-0 items-center justify-center rounded-full {variantClasses[
		variant
	]} {className}"
	style="width: {size}px; height: {size}px;"
>
	<Icon {name} size={Math.round(size * 0.5)} />
</div>
