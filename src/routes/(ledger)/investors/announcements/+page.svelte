<script lang="ts">
	import { DocumentRow, DocumentSearch, FinancialYearTabs } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { documents } from '#lib/data/documents';
	import { extractFinancialYears, sortDocuments } from '#lib/utils/documents';

	const announcementDocs = $derived(sortDocuments(documents.filter((d) => !d.hidden && d.sourcePage === '/corporate-announcements.html')));
	const years = $derived(extractFinancialYears(announcementDocs));
	let selectedYear = $state('all');

	const filtered = $derived(selectedYear === 'all' ? announcementDocs : announcementDocs.filter((d) => d.financialYear === selectedYear));
</script>

<SeoHead title="Corporate announcements" description="Complete archive of corporate announcements and Regulation 30 filings of B & A Limited." canonical="/investors/announcements" />

<PageHeader mode="ledger" title="Corporate announcements" lead="BSE corporate announcements, trading window closures, Regulation 74(5) certificates and compliance filings.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Investors', href: '/investors' }, { label: 'Corporate announcements' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist" spacing="ledger">
	<Container class="space-y-6">
		<DocumentSearch documents={announcementDocs} showCategoryFilter={false} />
		<FinancialYearTabs {years} bind:selected={selectedYear} />
		<p class="text-sm text-silt tabular-nums">
			Showing {filtered.length}
			{filtered.length === 1 ? 'announcement' : 'announcements'}
		</p>
		<ul class="divide-y divide-rule rounded-sm border border-rule">
			{#each filtered as doc (doc.id)}
				<DocumentRow {doc} />
			{/each}
		</ul>
	</Container>
</Band>
