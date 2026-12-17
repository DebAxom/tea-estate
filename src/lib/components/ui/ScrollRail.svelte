<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		label: string;
		class?: string;
		children?: Snippet;
	}

	let { label, class: className = '', children }: Props = $props();
</script>

<div role="region" aria-label={label} class="-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0 {className}">
	{@render children?.()}
</div>
