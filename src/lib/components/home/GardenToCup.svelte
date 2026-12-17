<script lang="ts">
	import { Band, Container } from '#lib/components/ui';
	import { gardenToCupStages } from '#lib/data/process';
	import ProcessStep from './ProcessStep.svelte';

	interface Props {
		detailed?: boolean;
	}

	let { detailed = false }: Props = $props();
</script>

<Band tone="mist">
	<Container>
		<div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
			<div class="max-w-2xl">
				<h2 class="font-serif text-3xl font-medium text-leaf md:text-4xl">From garden to cup</h2>
				<p class="mt-3 text-lg text-silt">Fresh green leaf travels straight from plucking to our factory troughs—seven measured steps from Assam bush to CTC granule.</p>
			</div>
			{#if !detailed}
				<a href="/tea/how-tea-is-made" class="text-sm font-medium text-liquor underline-offset-4 hover:underline"> Full manufacturing guide </a>
			{/if}
		</div>

		<ol class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
			{#each gardenToCupStages as stage (stage.slug)}
				<ProcessStep {stage} {detailed} />
			{/each}
		</ol>
	</Container>
</Band>
