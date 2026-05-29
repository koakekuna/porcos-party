<script lang="ts">
	let { name, color, size = 26 }: { name: string; color: string; size?: number } = $props();
</script>

<span
	class="avatar"
	style="--size: {size}px; width: {size}px; height: {size}px; background-color: {color};"
>
	{name[0].toUpperCase()}
</span>

<style>
	.avatar {
		display: inline-grid;
		place-items: center;
		border-radius: 50%;
		font-weight: bold;
		font-family: var(--f-display);
		font-size: calc(var(--size) * 0.45);
		color: var(--ink);
	}
</style>
