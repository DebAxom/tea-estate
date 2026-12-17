<script lang="ts">
	import { needFilters } from '#lib/data/products';
	import { gardens } from '#lib/data/gardens';
	import type { TeaNeedTag } from '#lib/types/product';

	interface Props {
		selectedNeed: TeaNeedTag | 'all';
		selectedGarden: string;
		onReset: () => void;
	}

	let { selectedNeed = $bindable('all'), selectedGarden = $bindable('all'), onReset }: Props = $props();
</script>

<div class="flex flex-col gap-5 rounded-sm border border-rule bg-paper p-5 md:flex-row md:items-end md:justify-between">
	<fieldset class="space-y-2">
		<legend class="text-sm font-medium text-leaf">Filter by how you drink</legend>
		<div class="flex flex-wrap gap-2">
			<button type="button" onclick={() => (selectedNeed = 'all')} aria-pressed={selectedNeed === 'all'} class="cursor-pointer rounded-sm border px-3 py-1.5 text-sm font-medium transition-colors {selectedNeed === 'all' ? 'border-leaf bg-leaf text-paper' : 'border-rule bg-mist text-ink hover:border-leaf'}"> All cups </button>
			{#each needFilters as need (need.key)}
				<button type="button" onclick={() => (selectedNeed = need.key)} aria-pressed={selectedNeed === need.key} class="cursor-pointer rounded-sm border px-3 py-1.5 text-sm font-medium transition-colors {selectedNeed === need.key ? 'border-leaf bg-leaf text-paper' : 'border-rule bg-mist text-ink hover:border-leaf'}">
					{need.label}
				</button>
			{/each}
		</div>
	</fieldset>

	<div class="flex flex-wrap items-end gap-3">
		<div>
			<label for="tea-garden-filter" class="mb-1.5 block text-sm font-medium text-leaf">Garden</label>
			<select id="tea-garden-filter" bind:value={selectedGarden} class="rounded-sm border border-rule bg-paper px-3 py-2 text-sm text-ink focus:border-liquor">
				<option value="all">All eight gardens</option>
				{#each gardens as garden (garden.slug)}
					<option value={garden.slug}>{garden.name}</option>
				{/each}
			</select>
		</div>
		{#if selectedNeed !== 'all' || selectedGarden !== 'all'}
			<button type="button" onclick={onReset} class="cursor-pointer rounded-sm border border-rule px-3 py-2 text-sm text-silt hover:border-leaf hover:text-ink"> Reset </button>
		{/if}
	</div>
</div>
