<script lang="ts">
	import { DocumentRow } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { documents } from '#lib/data/documents';
	import { sortDocuments } from '#lib/utils/documents';

	const scrutinizerDocs = $derived(sortDocuments(documents.filter((d) => !d.hidden && d.sourcePage === '/report-of-the-scrutinizer.html')));
</script>

<SeoHead title="Scrutinizer & voting reports" description="AGM and EGM voting results and Scrutinizer's Reports of B & A Limited." canonical="/investors/governance/scrutinizer" />

<PageHeader mode="ledger" title="Report of the scrutinizer" lead="AGM and EGM voting outcomes and scrutinizer reports.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Investors', href: '/investors' }, { label: 'Scrutinizer reports' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist" spacing="ledger">
	<Container>
		<ul class="divide-y divide-rule rounded-sm border border-rule">
			{#each scrutinizerDocs as doc (doc.id)}
				<DocumentRow {doc} />
			{/each}
		</ul>
	</Container>
</Band>
