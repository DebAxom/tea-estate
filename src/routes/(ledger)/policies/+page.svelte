<script lang="ts">
	import { DocumentGroup } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { documents } from '#lib/data/documents';

	const policyDocs = $derived(documents.filter((d) => !d.hidden && d.category === 'policies'));
</script>

<SeoHead title="Statutory policies" description="Board and statutory policies of B & A Limited including CSR, Vigil Mechanism, Risk Management, Insider Trading and Related Party Transactions." canonical="/policies" />

<PageHeader mode="ledger" title="Policies & CSR plans" lead="Board-approved statutory policies and annual Corporate Social Responsibility programme filings.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Investors', href: '/investors' }, { label: 'Policies' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist" spacing="ledger">
	<Container>
		<DocumentGroup title="Company policies & CSR programmes" documents={policyDocs} collapsibleSubGroups={false} />
	</Container>
</Band>
