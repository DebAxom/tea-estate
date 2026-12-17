<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children?: Snippet;
	}

	let { children }: Props = $props();
</script>

<div data-mode="ledger" class="bg-mist">
	{@render children?.()}
</div>
