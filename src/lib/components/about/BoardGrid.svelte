<script lang="ts">
	import type { Director } from '#lib/types/person';
	import DirectorCard from './DirectorCard.svelte';

	interface Props {
		directors: Director[];
	}

	let { directors }: Props = $props();
</script>

<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
	{#each directors as director (director.slug)}
		<DirectorCard {director} />
	{/each}
</div>
