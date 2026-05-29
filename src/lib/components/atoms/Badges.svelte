<script lang="ts">
	let { gf, vg }: { gf?: boolean; vg?: boolean } = $props();
</script>

<span class="badges">
	{#if gf}
		<span class="badge gf">GF</span>
	{/if}
	{#if vg}
		<span class="badge vg">VG</span>
	{/if}
</span>

<style>
	.badges {
		display: inline-flex;
		gap: 4px;
	}

	.badge {
		display: inline-block;
		padding: 3px 7px;
		font-family: var(--f-display);
		font-size: 10px;
		letter-spacing: 1.5px;
		color: var(--ink);
		border-radius: 5px;
	}

	.badge.gf {
		background: var(--gf);
	}

	.badge.vg {
		background: var(--vg);
	}
</style>
