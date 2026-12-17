<script lang="ts">
	interface Props {
		years: string[];
		selected: string;
	}

	let { years, selected = $bindable('all') }: Props = $props();
</script>

<div class="flex flex-wrap gap-2" role="group" aria-label="Filter by financial year">
	<button type="button" onclick={() => (selected = 'all')} aria-pressed={selected === 'all'} class="cursor-pointer rounded-sm border px-3 py-1.5 text-sm font-medium tabular-nums transition-colors {selected === 'all' ? 'border-leaf bg-leaf text-paper' : 'border-rule bg-paper text-ink hover:border-leaf'}"> All years </button>
	{#each years as yr (yr)}
		<button type="button" onclick={() => (selected = yr)} aria-pressed={selected === yr} class="cursor-pointer rounded-sm border px-3 py-1.5 text-sm font-medium tabular-nums transition-colors {selected === yr ? 'border-leaf bg-leaf text-paper' : 'border-rule bg-paper text-ink hover:border-leaf'}">
			{yr}
		</button>
	{/each}
</div>
