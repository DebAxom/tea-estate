<script lang="ts">
	import { BoardGrid } from '#lib/components/about';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, LinkButton, PageHeader } from '#lib/components/ui';
	import { directors } from '#lib/data/people';
</script>

<SeoHead title="Board of directors" description="The Board of Directors of B & A Limited, led by Chairman Robin Aidan Farley, Managing Director Somnath Chatterjee and Independent Directors." canonical="/about/board" />

<PageHeader title="Board of directors" lead="B & A Limited is governed by a majority-independent Board bringing together tea plantation, finance, banking and public-administration leadership.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Our story', href: '/about' }, { label: 'Board of directors' }]} />
	{/snippet}
	{#snippet actions()}
		<LinkButton href="/investors/governance/independent-directors" variant="secondary" size="sm">Appointment letters (PDFs)</LinkButton>
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container>
		<BoardGrid {directors} />
	</Container>
</Band>
