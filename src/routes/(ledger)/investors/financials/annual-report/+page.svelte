<script lang="ts">
	import { DocumentRow, FinancialYearTabs } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { documents } from '#lib/data/documents';
	import { extractFinancialYears, sortDocuments } from '#lib/utils/documents';

	const annualReports = $derived(sortDocuments(documents.filter((d) => !d.hidden && d.sourcePage === '/annual-report.html')));
	const years = $derived(extractFinancialYears(annualReports));
	let selectedYear = $state('all');

	const filtered = $derived(selectedYear === 'all' ? annualReports : annualReports.filter((d) => d.financialYear === selectedYear));
</script>

<SeoHead title="Annual reports" description="Annual reports of B & A Limited from FY 2010-11 to FY 2025-26." canonical="/investors/financials/annual-report" />

<PageHeader mode="ledger" title="Annual reports" lead="Published annual reports of B & A Limited containing the Board’s Report, Auditor’s Report and financial statements.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Investors', href: '/investors' }, { label: 'Annual reports' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist" spacing="ledger">
	<Container class="space-y-6">
		<FinancialYearTabs {years} bind:selected={selectedYear} />
		<ul class="divide-y divide-rule rounded-sm border border-rule">
			{#each filtered as doc (doc.id)}
				<DocumentRow {doc} />
			{/each}
		</ul>
	</Container>
</Band>
