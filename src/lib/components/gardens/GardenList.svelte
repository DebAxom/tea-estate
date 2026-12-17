<script lang="ts">
	import type { Garden } from '#lib/types/garden';
	import GardenCard from './GardenCard.svelte';

	interface Props {
		items: Garden[];
	}

	let { items }: Props = $props();
</script>

<div class="grid gap-8 md:grid-cols-2">
	{#each items as garden (garden.slug)}
		<GardenCard {garden} />
	{/each}
</div>
