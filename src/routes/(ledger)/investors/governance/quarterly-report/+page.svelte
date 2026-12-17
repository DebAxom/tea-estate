<script lang="ts">
	import { DocumentRow, FinancialYearTabs } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { documents } from '#lib/data/documents';
	import { extractFinancialYears, sortDocuments } from '#lib/utils/documents';

	const governanceDocs = $derived(sortDocuments(documents.filter((d) => !d.hidden && (d.sourcePage === '/quarterly-report-on-corporate-governance.html' || d.href.endsWith('/governance.pdf')))));
	const years = $derived(extractFinancialYears(governanceDocs));
	let selectedYear = $state('all');

	const filtered = $derived(selectedYear === 'all' ? governanceDocs : governanceDocs.filter((d) => d.financialYear === selectedYear));
</script>

<SeoHead title="Quarterly corporate governance reports" description="Quarterly corporate governance compliance reports submitted by B & A Limited." canonical="/investors/governance/quarterly-report" />

<PageHeader mode="ledger" title="Quarterly report on corporate governance" lead="Quarterly corporate governance compliance filings under SEBI (LODR) Regulations.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Investors', href: '/investors' }, { label: 'Quarterly governance reports' }]} />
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
