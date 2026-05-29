<script lang="ts">
	// stars: 0-5
	let { stars }: { stars?: number } = $props();
</script>

{#if stars}
	<span class="mini-stars">
		{#each { length: stars }}★{/each}{#each { length: 5 - stars }}☆{/each}
	</span>
{/if}

<style>
	.mini-stars {
		font-size: 10px;
		letter-spacing: 1px;
		color: var(--yellow);
		line-height: 1;
	}
</style>
