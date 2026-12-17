<script lang="ts">
	import { DocumentRow } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { documents } from '#lib/data/documents';
	import { sortDocuments } from '#lib/utils/documents';

	const iepfDocs = $derived(sortDocuments(documents.filter((d) => !d.hidden && d.sourcePage === '/unpaid-dividend-list.html')));
</script>

<SeoHead title="Unpaid dividend & IEPF" description="Unclaimed dividend lists and shares due for transfer to the Investor Education and Protection Fund (IEPF)." canonical="/investors/shareholder-services/unpaid-dividend" />

<PageHeader mode="ledger" title="Unpaid dividend & IEPF transfers" lead="Statements of unclaimed and unpaid dividends and shares due for transfer to the Investor Education and Protection Fund.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Investors', href: '/investors' }, { label: 'Unpaid dividend & IEPF' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist" spacing="ledger">
	<Container>
		<ul class="divide-y divide-rule rounded-sm border border-rule">
			{#each iepfDocs as doc (doc.id)}
				<DocumentRow {doc} />
			{/each}
		</ul>
	</Container>
</Band>
