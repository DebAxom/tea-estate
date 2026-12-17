<script lang="ts">
	import { DocumentRow } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { documents } from '#lib/data/documents';
	import { sortDocuments } from '#lib/utils/documents';

	const subsidiaryDocs = $derived(sortDocuments(documents.filter((d) => !d.hidden && d.sourcePage === '/annual-report-of-subsidiary-company.html')));
</script>

<SeoHead title="Subsidiary annual reports & notices" description="Annual reports and AGM/EGM notices of subsidiary B & A Packaging India Limited." canonical="/investors/financials/subsidiary-reports" />

<PageHeader mode="ledger" title="Subsidiary annual reports & notices" lead="Annual reports and general meeting notices of B & A Packaging India Limited.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Investors', href: '/investors' }, { label: 'Subsidiary reports' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist" spacing="ledger">
	<Container>
		<ul class="divide-y divide-rule rounded-sm border border-rule">
			{#each subsidiaryDocs as doc (doc.id)}
				<DocumentRow {doc} />
			{/each}
		</ul>
	</Container>
</Band>
