<script lang="ts">
	import { DocumentRow, InvestorContactCard } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { documents } from '#lib/data/documents';
	import { sortDocuments } from '#lib/utils/documents';

	const shareholderInfoDocs = $derived(sortDocuments(documents.filter((d) => !d.hidden && d.category === 'shareholder-services' && d.sourcePage === '/')));
</script>

<SeoHead title="Investor contacts & shareholder services" description="Company Secretary, Compliance Officer, Registrar & Share Transfer Agent and shareholder KYC/demat circulars of B & A Limited." canonical="/investors/shareholder-services/contacts" />

<PageHeader mode="ledger" title="Investor contacts & shareholder services" lead="Compliance officer, grievance redressal, registrar and share transfer agent contacts, plus KYC and demat notices.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Investors', href: '/investors' }, { label: 'Investor contacts' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist" spacing="ledger">
	<Container class="space-y-10">
		<InvestorContactCard />

		<section aria-labelledby="shareholder-circulars" class="space-y-3">
			<h2 id="shareholder-circulars" class="font-serif text-xl font-medium text-leaf">Shareholder information, KYC &amp; demat notices</h2>
			<ul class="divide-y divide-rule rounded-sm border border-rule">
				{#each shareholderInfoDocs as doc (doc.id)}
					<DocumentRow {doc} />
				{/each}
			</ul>
		</section>
	</Container>
</Band>
