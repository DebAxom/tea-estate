<script lang="ts">
	import { DataTable } from '#lib/components/ui';
	import { latestShareholdingSummary } from '#lib/data/shareholding';
</script>

<div class="space-y-3">
	<div class="flex flex-wrap items-baseline justify-between gap-2">
		<h2 class="font-serif text-xl font-medium text-leaf">
			Shareholding summary as on {latestShareholdingSummary.asOnDate} ({latestShareholdingSummary.quarterLabel})
		</h2>
		<p class="text-xs text-silt tabular-nums">
			Scrip Code: {latestShareholdingSummary.scripCode} · ISIN: {latestShareholdingSummary.isin}
		</p>
	</div>

	<DataTable caption={`Shareholding summary of B & A Limited as on ${latestShareholdingSummary.asOnDate}`}>
		{#snippet head()}
			<tr>
				<th scope="col" class="px-4 py-3">Category</th>
				<th scope="col" class="px-4 py-3 text-right">Shareholders</th>
				<th scope="col" class="px-4 py-3 text-right">Shares held</th>
				<th scope="col" class="px-4 py-3 text-right">% of total</th>
				<th scope="col" class="px-4 py-3 text-right">Dematerialised</th>
			</tr>
		{/snippet}
		{#snippet body()}
			{#each latestShareholdingSummary.rows as row (row.category)}
				<tr>
					<td class="px-4 py-3 font-medium">{row.category}</td>
					<td class="px-4 py-3 text-right">{row.shareholders.toLocaleString('en-IN')}</td>
					<td class="px-4 py-3 text-right">{row.sharesHeld.toLocaleString('en-IN')}</td>
					<td class="px-4 py-3 text-right">{row.percentage}</td>
					<td class="px-4 py-3 text-right">{row.dematerialisedShares.toLocaleString('en-IN')}</td>
				</tr>
			{/each}
		{/snippet}
		{#snippet foot()}
			<tr>
				<td class="px-4 py-3">{latestShareholdingSummary.total.category}</td>
				<td class="px-4 py-3 text-right">{latestShareholdingSummary.total.shareholders.toLocaleString('en-IN')}</td>
				<td class="px-4 py-3 text-right">{latestShareholdingSummary.total.sharesHeld.toLocaleString('en-IN')}</td>
				<td class="px-4 py-3 text-right">{latestShareholdingSummary.total.percentage}</td>
				<td class="px-4 py-3 text-right">{latestShareholdingSummary.total.dematerialisedShares.toLocaleString('en-IN')}</td>
			</tr>
		{/snippet}
	</DataTable>
</div>
