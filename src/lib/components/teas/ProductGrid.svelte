<script lang="ts">
	import type { Tea } from '#lib/types/product';
	import ProductCard from './ProductCard.svelte';

	interface Props {
		items: Tea[];
	}

	let { items }: Props = $props();
</script>

{#if items.length === 0}
	<div class="rounded-sm border border-rule bg-paper p-8 text-center">
		<p class="font-serif text-lg text-leaf">No teas match this filter.</p>
		<p class="mt-1 text-sm text-silt">Reset the filters above to view all B &amp; A Limited estate teas.</p>
	</div>
{:else}
	<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
		{#each items as tea (tea.slug)}
			<ProductCard {tea} />
		{/each}
	</div>
{/if}
