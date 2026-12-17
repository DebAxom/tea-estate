<script lang="ts">
	import { Band, Container, ScrollRail } from '#lib/components/ui';
	import { ProductCard } from '#lib/components/teas';
	import { teas } from '#lib/data/products';

	const featured = teas.slice(0, 3);
</script>

<Band tone="paper">
	<Container>
		<div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
			<div class="max-w-2xl">
				<h2 class="font-serif text-3xl font-medium text-leaf md:text-4xl">From our three processing centres</h2>
				<p class="mt-3 text-lg text-silt">Single-origin Gatoonga packaged tea for households alongside bulk estate CTC lots for auctions and trade buyers.</p>
			</div>
			<a href="/teas" class="text-sm font-medium text-liquor underline-offset-4 hover:underline"> View all teas </a>
		</div>

		<div class="mt-10">
			<ScrollRail label="Featured teas">
				{#each featured as tea (tea.slug)}
					<ProductCard {tea} compact />
				{/each}
			</ScrollRail>
		</div>
	</Container>
</Band>
