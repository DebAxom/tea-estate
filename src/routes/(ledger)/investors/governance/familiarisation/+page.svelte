<script lang="ts">
	import { DocumentRow } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { documents } from '#lib/data/documents';
	import { sortDocuments } from '#lib/utils/documents';

	const familiarisationDocs = $derived(sortDocuments(documents.filter((d) => !d.hidden && d.sourcePage === '/familiarization-programmee.html')));
</script>

<SeoHead title="Familiarisation programme" description="Details of familiarisation programmes imparted to Independent Directors of B & A Limited." canonical="/investors/governance/familiarisation" />

<PageHeader mode="ledger" title="Familiarisation programme" lead="Details of familiarisation programmes imparted to Independent Directors.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Investors', href: '/investors' }, { label: 'Familiarisation programme' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist" spacing="ledger">
	<Container>
		<ul class="divide-y divide-rule rounded-sm border border-rule">
			{#each familiarisationDocs as doc (doc.id)}
				<DocumentRow {doc} />
			{/each}
		</ul>
	</Container>
</Band>
