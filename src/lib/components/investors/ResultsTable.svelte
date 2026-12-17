<script lang="ts">
	import { DataTable, Icon } from '#lib/components/ui';
	import { formatBytes, formatDate } from '#lib/utils/format';
	import type { CompanyDocument } from '#lib/types/document';

	interface Props {
		documents: CompanyDocument[];
	}

	let { documents }: Props = $props();
</script>

<DataTable caption="Financial results filings of B & A Limited" stickyHeader>
	{#snippet head()}
		<tr>
			<th scope="col" class="px-4 py-3">Filing</th>
			<th scope="col" class="px-4 py-3">Year</th>
			<th scope="col" class="px-4 py-3">Updated</th>
			<th scope="col" class="px-4 py-3 text-right">File</th>
		</tr>
	{/snippet}
	{#snippet body()}
		{#each documents as doc (doc.id)}
			{@const size = formatBytes(doc.sizeBytes)}
			<tr>
				<td class="px-4 py-3 font-medium">
					<a href={doc.href} target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 text-ink underline-offset-4 hover:text-liquor hover:underline">
						<span>{doc.title}</span>
						<Icon name="external" class="h-3.5 w-3.5 text-silt" />
						<span class="sr-only">({size ? `PDF, ${size}` : 'PDF'}, opens in new tab)</span>
					</a>
				</td>
				<td class="px-4 py-3 whitespace-nowrap text-silt">{doc.financialYear ?? '—'}</td>
				<td class="px-4 py-3 whitespace-nowrap text-silt">{formatDate(doc.lastModified) || '—'}</td>
				<td class="px-4 py-3 text-right whitespace-nowrap text-silt">
					{size ? `PDF (${size})` : 'PDF'}
				</td>
			</tr>
		{/each}
	{/snippet}
</DataTable>
