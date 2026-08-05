<script lang="ts" module>
	export type IconName =
		| 'compass'
		| 'plate'
		| 'chef-hat'
		| 'heart'
		| 'heart-filled'
		| 'pencil'
		| 'trash'
		| 'lock'
		| 'clock'
		| 'close'
		| 'check';
</script>

<script lang="ts">
	interface Props {
		name: IconName;
		size?: number;
		class?: string;
	}

	let { name, size = 20, class: className = '' }: Props = $props();
</script>

<!--
	Small flat-glyph icon set (STYLE.md §6: "simple flat glyphs… never raw unstyled icons").
	Hand-drawn, dependency-free — stroke-based so a single currentColor drives every icon.
-->
<svg
	viewBox="0 0 24 24"
	width={size}
	height={size}
	class={className}
	fill="none"
	stroke="currentColor"
	stroke-width="1.75"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	{#if name === 'compass'}
		<circle cx="12" cy="12" r="9" />
		<path d="M15 9 L10.5 13.5 L9 15 L13.5 10.5 Z" fill="currentColor" stroke="none" />
	{:else if name === 'plate'}
		<circle cx="12" cy="12" r="9" />
		<circle cx="12" cy="12" r="4.5" />
	{:else if name === 'chef-hat'}
		<path
			d="M7 11c-1.66 0-3-1.34-3-3s1.34-3 3-3c.35 0 .68.06 1 .17C8.4 3.78 10.06 2.5 12 2.5s3.6 1.28 4 2.67c.32-.11.65-.17 1-.17 1.66 0 3 1.34 3 3s-1.34 3-3 3"
		/>
		<path d="M7 11h10v6.5c0 .55-.45 1-1 1H8c-.55 0-1-.45-1-1Z" />
		<path d="M6 21.5h12" />
	{:else if name === 'heart'}
		<path
			d="M12 20.5 4.6 13.1a4.6 4.6 0 0 1 0-6.5 4.6 4.6 0 0 1 6.5 0l.9.9.9-.9a4.6 4.6 0 0 1 6.5 0 4.6 4.6 0 0 1 0 6.5Z"
		/>
	{:else if name === 'heart-filled'}
		<path
			d="M12 20.5 4.6 13.1a4.6 4.6 0 0 1 0-6.5 4.6 4.6 0 0 1 6.5 0l.9.9.9-.9a4.6 4.6 0 0 1 6.5 0 4.6 4.6 0 0 1 0 6.5Z"
			fill="currentColor"
		/>
	{:else if name === 'pencil'}
		<path d="M4 20l.8-3.6L16.4 4.8a1.5 1.5 0 0 1 2.1 0l.7.7a1.5 1.5 0 0 1 0 2.1L7.6 19.2Z" />
		<path d="M14.5 6.7l2.8 2.8" />
	{:else if name === 'trash'}
		<path d="M5 7h14" />
		<path d="M9 7V5.5c0-.55.45-1 1-1h4c.55 0 1 .45 1 1V7" />
		<path d="M7 7l1 12.5c.03.55.48 1 1 1h6c.52 0 .97-.45 1-1L17 7" />
		<path d="M10 11v5" />
		<path d="M14 11v5" />
	{:else if name === 'lock'}
		<rect x="5" y="11" width="14" height="9" rx="2" />
		<path d="M8 11V8a4 4 0 0 1 8 0v3" />
	{:else if name === 'clock'}
		<circle cx="12" cy="12" r="9" />
		<path d="M12 7.5V12l3 2" />
	{:else if name === 'close'}
		<path d="M5 5l14 14" />
		<path d="M19 5L5 19" />
	{:else if name === 'check'}
		<path d="M5 12.5l4.5 4.5L19 7.5" />
	{/if}
</svg>
