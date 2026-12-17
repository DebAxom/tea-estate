<script lang="ts">
	import { DocumentSearch, FinancialYearTabs, ResultsTable } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { documents } from '#lib/data/documents';
	import { extractFinancialYears, sortDocuments } from '#lib/utils/documents';

	const resultDocs = $derived(sortDocuments(documents.filter((d) => !d.hidden && d.sourcePage === '/financial-results.html')));
	const years = $derived(extractFinancialYears(resultDocs));
	let selectedYear = $state('all');

	const filtered = $derived(selectedYear === 'all' ? resultDocs : resultDocs.filter((d) => d.financialYear === selectedYear));
</script>

<SeoHead title="Financial results" description="Quarterly and annual audited financial results of B & A Limited." canonical="/investors/financials/results" />

<PageHeader mode="ledger" title="Financial results" lead="Quarterly unaudited and annual audited financial results filed with BSE Limited.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Investors', href: '/investors' }, { label: 'Financial results' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist" spacing="ledger">
	<Container class="space-y-6">
		<DocumentSearch documents={resultDocs} showCategoryFilter={false} />
		<FinancialYearTabs {years} bind:selected={selectedYear} />
		<ResultsTable documents={filtered} />
	</Container>
</Band>
