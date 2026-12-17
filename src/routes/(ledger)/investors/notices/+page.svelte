<script lang="ts">
	import { DocumentGroup } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { documents } from '#lib/data/documents';

	const noticeDocs = $derived(documents.filter((d) => !d.hidden && (d.sourcePage === '/notice.html' || d.category === 'constitutional')));
</script>

<SeoHead title="Notices & constitutional documents" description="AGM/EGM notices, postal ballot notices and Memorandum & Articles of Association of B & A Limited." canonical="/investors/notices" />

<PageHeader mode="ledger" title="Notices & constitutional documents" lead="General meeting notices and the Memorandum and Articles of Association of B & A Limited.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Investors', href: '/investors' }, { label: 'Notices' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist" spacing="ledger">
	<Container>
		<DocumentGroup title="General meeting notices & constitutional records" documents={noticeDocs} collapsibleSubGroups={false} />
	</Container>
</Band>
