<!--
	Full illustrated hero scene (STYLE.md §4/§5): one motivated light source (a rising "waypoint sun")
	behind layered, hazy mountain silhouettes with soft depth-of-field — replaces the earlier
	logo-scale CompassMotif + generic blur-blob combination on the homepage fold.
-->
<svg
	viewBox="0 0 800 420"
	class="h-full w-full"
	preserveAspectRatio="xMidYMax slice"
	role="img"
	aria-label="Bergpanorama mit aufgehender Wegpunkt-Sonne"
>
	<defs>
		<radialGradient id="hero-sun" cx="50%" cy="38%" r="60%">
			<stop offset="0%" stop-color="var(--color-glow-400)" stop-opacity="0.95" />
			<stop offset="45%" stop-color="var(--color-glow-500)" stop-opacity="0.5" />
			<stop offset="100%" stop-color="var(--color-glow-600)" stop-opacity="0" />
		</radialGradient>
		<radialGradient id="hero-haze" cx="50%" cy="55%" r="70%">
			<stop offset="0%" stop-color="var(--color-accent2-400)" stop-opacity="0.14" />
			<stop offset="100%" stop-color="var(--color-accent2-400)" stop-opacity="0" />
		</radialGradient>
		<linearGradient id="hero-range-1" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="var(--color-surface-700)" stop-opacity="0.55" />
			<stop offset="100%" stop-color="var(--color-base-900)" stop-opacity="0.55" />
		</linearGradient>
		<linearGradient id="hero-range-2" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="var(--color-surface-800)" />
			<stop offset="100%" stop-color="var(--color-base-900)" />
		</linearGradient>
		<linearGradient id="hero-range-3" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="var(--color-base-900)" />
			<stop offset="100%" stop-color="var(--color-base-950)" />
		</linearGradient>
	</defs>

	<rect width="800" height="420" fill="url(#hero-haze)" />

	<circle cx="400" cy="150" r="130" fill="url(#hero-sun)" />
	<circle
		cx="400"
		cy="150"
		r="52"
		fill="none"
		stroke="var(--color-glow-400)"
		stroke-opacity="0.5"
		stroke-width="1.5"
	/>

	<!-- birds: a small living detail, per STYLE.md §5 -->
	<g stroke="var(--color-text-100)" stroke-opacity="0.5" stroke-width="2" fill="none">
		<path d="M270 110 q8 -8 16 0 q8 -8 16 0" />
		<path d="M310 95 q6 -6 12 0 q6 -6 12 0" />
	</g>

	<!-- farthest, hazy range -->
	<path
		d="M0 300 C 60 250, 120 245, 160 285 C 200 240, 250 235, 300 280 C 340 235, 400 232, 450 278
		   C 490 235, 550 238, 600 282 C 650 240, 710 244, 760 288 C 780 296, 792 302, 800 310
		   L 800 420 L 0 420 Z"
		fill="url(#hero-range-1)"
	/>

	<!-- mid range -->
	<path
		d="M0 335 C 70 275, 130 270, 175 320 C 220 268, 285 264, 340 318 C 385 266, 450 262, 500 316
		   C 545 268, 605 272, 655 322 C 700 278, 750 282, 800 328
		   L 800 420 L 0 420 Z"
		fill="url(#hero-range-2)"
	/>

	<!-- near range, soft bulbous peaks catching the glow -->
	<path
		d="M0 375 C 55 320, 110 316, 150 360 C 195 312, 260 308, 310 358
		   C 355 310, 420 306, 470 356 C 515 312, 575 316, 620 362
		   C 665 320, 720 324, 770 366 C 785 374, 794 380, 800 386
		   L 800 420 L 0 420 Z"
		fill="url(#hero-range-3)"
	/>

	<!-- waypoint marker on the nearest summit -->
	<g transform="translate(150 340) rotate(-14)">
		<path d="M0 -11 L5 5 L0 1.5 L-5 5 Z" fill="var(--color-glow-400)" />
		<path d="M0 11 L5 -5 L0 -1.5 L-5 -5 Z" fill="var(--color-text-100)" opacity="0.8" />
	</g>
	<circle cx="150" cy="340" r="2.5" fill="var(--color-text-100)" />
</svg>
