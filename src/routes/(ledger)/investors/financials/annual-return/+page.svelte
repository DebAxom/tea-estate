<script lang="ts">
	import { DocumentRow } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { documents } from '#lib/data/documents';
	import { sortDocuments } from '#lib/utils/documents';

	const returns = $derived(sortDocuments(documents.filter((d) => !d.hidden && (d.sourcePage === '/annual-return.html' || d.sourcePage === '(known list)'))));
</script>

<SeoHead title="Annual returns (Form MGT-7)" description="Annual returns (Form MGT-7) filed by B & A Limited under Section 92 of the Companies Act, 2013." canonical="/investors/financials/annual-return" />

<PageHeader mode="ledger" title="Annual returns (Form MGT-7)" lead="Annual returns filed under the Companies Act, 2013 across financial years.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Investors', href: '/investors' }, { label: 'Annual returns' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist" spacing="ledger">
	<Container>
		<ul class="divide-y divide-rule rounded-sm border border-rule">
			{#each returns as doc (doc.id)}
				<DocumentRow {doc} />
			{/each}
		</ul>
	</Container>
</Band>
