<script lang="ts">
	interface Props {
		size?: number;
		class?: string;
	}

	let { size = 96, class: className = '' }: Props = $props();
</script>

<!--
	Signature illustration: a glowing waypoint sun rising behind soft, rounded mountain silhouettes.
	Ties the "cooking as a journey" concept (STYLE.md §1) to a concrete motif — used at hero scale
	on the homepage and at thumbnail scale as the recipe-photo placeholder.
-->
<svg
	viewBox="0 0 200 200"
	width={size}
	height={size}
	class={className}
	role="img"
	aria-label="Kochkompass Wegpunkt-Symbol"
>
	<defs>
		<radialGradient id="compass-sun" cx="50%" cy="42%" r="55%">
			<stop offset="0%" stop-color="var(--color-glow-400)" stop-opacity="0.95" />
			<stop offset="55%" stop-color="var(--color-glow-500)" stop-opacity="0.55" />
			<stop offset="100%" stop-color="var(--color-glow-600)" stop-opacity="0" />
		</radialGradient>
		<linearGradient id="compass-mountain-back" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="var(--color-surface-700)" />
			<stop offset="100%" stop-color="var(--color-surface-800)" />
		</linearGradient>
		<linearGradient id="compass-mountain-front" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="var(--color-base-900)" />
			<stop offset="100%" stop-color="var(--color-base-950)" />
		</linearGradient>
	</defs>

	<circle cx="100" cy="86" r="70" fill="url(#compass-sun)" />
	<circle
		cx="100"
		cy="86"
		r="30"
		fill="none"
		stroke="var(--color-glow-400)"
		stroke-opacity="0.6"
		stroke-width="1.5"
	/>

	<!-- distant, hazier range -->
	<path
		d="M -10 145
		   C 20 110, 45 108, 62 132
		   C 76 108, 96 106, 112 130
		   C 128 104, 152 106, 168 128
		   C 182 116, 196 118, 210 138
		   L 210 210 L -10 210 Z"
		fill="url(#compass-mountain-back)"
		opacity="0.7"
	/>

	<!-- near range, soft bulbous peaks -->
	<path
		d="M -10 175
		   C 15 130, 40 128, 58 160
		   C 74 122, 104 120, 124 158
		   C 142 128, 172 130, 192 168
		   C 200 176, 206 182, 210 190
		   L 210 210 L -10 210 Z"
		fill="url(#compass-mountain-front)"
	/>

	<!-- waypoint needle marking the summit -->
	<g transform="translate(100 150) rotate(-18)">
		<path d="M 0 -13 L 6 6 L 0 2 L -6 6 Z" fill="var(--color-glow-400)" />
		<path d="M 0 13 L 6 -6 L 0 -2 L -6 -6 Z" fill="var(--color-text-100)" opacity="0.85" />
	</g>
	<circle cx="100" cy="150" r="3" fill="var(--color-text-100)" />
</svg>
