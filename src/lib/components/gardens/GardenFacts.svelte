<script lang="ts">
	import { DataTable } from '#lib/components/ui';
	import type { Garden } from '#lib/types/garden';

	interface Props {
		garden: Garden;
	}

	let { garden }: Props = $props();
</script>

<div class="space-y-8">
	<div class="rounded-sm border border-rule bg-paper p-6">
		<h2 class="font-serif text-xl font-medium text-leaf">Garden facts</h2>
		<dl class="mt-4 divide-y divide-rule">
			{#each garden.facts as fact (fact.label)}
				<div class="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between">
					<dt class="text-sm text-silt">{fact.label}</dt>
					<dd class="text-sm font-semibold text-ink tabular-nums">{fact.value}</dd>
				</div>
			{/each}
		</dl>
	</div>

	{#if garden.productionHistory?.length}
		<div>
			<h2 class="mb-3 font-serif text-xl font-medium text-leaf">Own-garden green leaf production</h2>
			<DataTable caption={`${garden.name} annual green leaf production in kilograms`}>
				{#snippet head()}
					<tr>
						<th scope="col" class="px-4 py-3">Year</th>
						<th scope="col" class="px-4 py-3 text-right">Own-estate output (kg)</th>
					</tr>
				{/snippet}
				{#snippet body()}
					{#each garden.productionHistory as row (row.year)}
						<tr>
							<td class="px-4 py-3 font-medium">{row.year}</td>
							<td class="px-4 py-3 text-right">
								{row.ownLeafKg ? row.ownLeafKg.toLocaleString('en-IN') : '—'}
							</td>
						</tr>
					{/each}
				{/snippet}
			</DataTable>
		</div>
	{/if}
</div>
