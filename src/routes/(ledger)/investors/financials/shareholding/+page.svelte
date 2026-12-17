<script lang="ts">
	import { DocumentRow, FinancialYearTabs, ShareholdingTable } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { documents } from '#lib/data/documents';
	import { extractFinancialYears, sortDocuments } from '#lib/utils/documents';

	const shareholdingDocs = $derived(sortDocuments(documents.filter((d) => !d.hidden && d.sourcePage === '/shareholding-pattern.html')));
	const years = $derived(extractFinancialYears(shareholdingDocs));
	let selectedYear = $state('all');

	const filtered = $derived(selectedYear === 'all' ? shareholdingDocs : shareholdingDocs.filter((d) => d.financialYear === selectedYear));
</script>

<SeoHead title="Shareholding pattern" description="Quarterly shareholding pattern filings and latest summary of B & A Limited." canonical="/investors/financials/shareholding" />

<PageHeader mode="ledger" title="Shareholding pattern" lead="Quarterly shareholding statements filed under SEBI (LODR) Regulation 31(1)(b).">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Investors', href: '/investors' }, { label: 'Shareholding pattern' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist" spacing="ledger">
	<Container class="space-y-8">
		<ShareholdingTable />
		<div class="space-y-4">
			<h2 class="font-serif text-xl font-medium text-leaf">Quarterly shareholding filings (PDF)</h2>
			<FinancialYearTabs {years} bind:selected={selectedYear} />
			<ul class="divide-y divide-rule rounded-sm border border-rule">
				{#each filtered as doc (doc.id)}
					<DocumentRow {doc} />
				{/each}
			</ul>
		</div>
	</Container>
</Band>
