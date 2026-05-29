<script lang="ts">
	import Star from '../atoms/Star.svelte';
	// stars: current rating (0-5) from parent
	// onChange: callback to notify parent when rating changes
	let { stars = 0, onChange }: { stars?: number; onChange?: (n: number) => void } = $props();

	// Called when any star is clicked
	// n: the star number that was clicked (1-5)
	// Toggle: if clicking same rating, deselect (0); otherwise set to that rating
	const handleClick = (n: number) => {
		const newRating = stars === n ? 0 : n;
		onChange?.(newRating);
	};
</script>

<div class="stars">
	{#each { length: 5 }, index}
		<!-- filled: true if this star's 1-indexed number is <= current rating -->
		<!-- onClick: calls handleClick with the 1-indexed star number -->
		<Star filled={index + 1 <= stars} onClick={() => handleClick(index + 1)} />
	{/each}
</div>

<style>
	.stars {
		display: inline-flex;
		gap: 2px;
	}
</style>
