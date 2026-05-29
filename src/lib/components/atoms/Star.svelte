<script lang="ts">
	let { filled, onClick }: { filled: boolean; onClick: () => void } = $props();
</script>

<button
	class="star"
	class:active={filled}
	onclick={onClick}
	aria-label={filled ? 'Filled star' : 'Empty star'}
>
	<svg viewBox="0 0 32 32" width="32" height="32">
		<path
			class="fill"
			d="M16 2.6 l4.1 8.7 9.4 1.2 -6.9 6.6 1.8 9.4 -8.4-4.7 -8.4 4.7 1.8-9.4 -6.9-6.6 9.4-1.2 Z"
		>
		</path>
		<path
			class="stroke"
			d="M16 2.6 l4.1 8.7 9.4 1.2 -6.9 6.6 1.8 9.4 -8.4-4.7 -8.4 4.7 1.8-9.4 -6.9-6.6 9.4-1.2 Z"
		>
		</path>
	</svg>
</button>

<style>
	.star {
		width: 32px;
		height: 32px;
		display: inline-flex;
		transition: scale 80ms;
	}

	.star .fill {
		fill: var(--cream);
		opacity: 0.18;
	}

	.star .stroke {
		stroke: var(--ink);
		stroke-width: 1.5;
		fill: none;
	}

	.star.active .fill {
		fill: var(--yellow);
		opacity: 1;
	}

	.star:active {
		scale: 0.85;
	}
</style>
