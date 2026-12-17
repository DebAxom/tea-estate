<script lang="ts">
	import { Band, Container } from '#lib/components/ui';
	import { communityPillars } from '#lib/data/community';
	import CommunityPillar from './CommunityPillar.svelte';
</script>

<Band tone="paper">
	<Container>
		<div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
			<div class="max-w-2xl">
				<h2 class="font-serif text-3xl font-medium text-leaf md:text-4xl">People, certification &amp; community</h2>
				<p class="mt-3 text-lg text-silt">Grounded in our CSR policy, garden workforce programmes and Trustea-verified factories.</p>
			</div>
			<a href="/community" class="text-sm font-medium text-liquor underline-offset-4 hover:underline"> CSR programmes </a>
		</div>

		<div class="mt-10 grid gap-6 md:grid-cols-3">
			{#each communityPillars as pillar (pillar.slug)}
				<CommunityPillar {pillar} />
			{/each}
		</div>
	</Container>
</Band>
