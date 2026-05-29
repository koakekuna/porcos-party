<script lang="ts">
  import '../app.css';
  import { app } from '$lib/state.svelte';
  import { browser } from '$app/environment';

  let { children } = $props();

  // Mirror appearance state onto <body> so CSS selectors like
  // body[data-theme="cherry"] can fire.
  $effect(() => {
    if (!browser) return;
    document.body.dataset.theme   = app.theme;
    document.body.dataset.density = app.density;
    document.body.dataset.drips   = app.drips;
  });
</script>

{@render children()}
