<script lang="ts">
	import Avatar from '$lib/components/atoms/Avatar.svelte';
	import Badges from '$lib/components/atoms/Badges.svelte';
	import MiniStars from '$lib/components/atoms/MiniStars.svelte';
	import Star from '$lib/components/atoms/Star.svelte';
	import StarsInput from '$lib/components/molecules/StarsInput.svelte';
	import { WEEKS } from '$lib/data';
	import { app } from '$lib/state.svelte';
	import { findCurrentWeekIdx } from '$lib/utils';

	const currentIdx = findCurrentWeekIdx(WEEKS);
	const currentWeek = WEEKS[currentIdx];

	let rating = $state(2);

	// Sanity check — remove once you start building components
	console.log('Current week:', currentWeek.range);
	console.log('Friends:', app.friends);
</script>

<!-- SVG filter for the hand-drawn wobble on the poster border -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
	<defs>
		<filter id="wobble">
			<feTurbulence baseFrequency="0.015" numOctaves="2" seed="3" />
			<feDisplacementMap in="SourceGraphic" scale="3" />
		</filter>
	</defs>
</svg>

<div class="app">
	<!-- Components go here -->
	<p style="font-family: var(--f-hand); font-size: 1.5rem;">
		Ready to build · {currentWeek.range}
	</p>
	<h2>Components</h2>
	<h3>Badges</h3>
	<Badges gf={true} vg={true} />
	<h3>Avatar</h3>
	<Avatar name="John" color="#ee6388" size={40} />
	<Avatar name="Amanda" color="#fcd86a" />
	<h3>MiniStars</h3>
	<MiniStars stars={2} />
	<MiniStars stars={5} />
	<MiniStars stars={1} />
	<h3>Star</h3>
	<Star filled={true} />
	<Star />
	<h3>StarsInput</h3>
	<StarsInput stars={rating} onChange={(n) => (rating = n)} />
</div>
