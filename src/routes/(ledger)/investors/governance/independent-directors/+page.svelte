<script lang="ts">
	import { DocumentRow } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { documents } from '#lib/data/documents';
	import { sortDocuments } from '#lib/utils/documents';

	const letterDocs = $derived(sortDocuments(documents.filter((d) => !d.hidden && d.sourcePage === '/appointmment-letters-of-independent-directors.html')));
</script>

<SeoHead title="Independent directors appointment letters" description="Terms and conditions of appointment and re-appointment of Independent Directors of B & A Limited." canonical="/investors/governance/independent-directors" />

<PageHeader mode="ledger" title="Appointment letters of independent directors" lead="Published terms and conditions of appointment and re-appointment of Independent Directors.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Investors', href: '/investors' }, { label: 'Independent directors' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist" spacing="ledger">
	<Container>
		<ul class="divide-y divide-rule rounded-sm border border-rule">
			{#each letterDocs as doc (doc.id)}
				<DocumentRow {doc} />
			{/each}
		</ul>
	</Container>
</Band>
