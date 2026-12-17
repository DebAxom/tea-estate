<script lang="ts">
	import { CommitteeList } from '#lib/components/about';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { boardCommittees, committeeSecretary } from '#lib/data/people';
</script>

<SeoHead title="Committees of the board" description="Composition of B & A Limited's Audit, Nomination & Remuneration, Stakeholders Relationship and Share Transfer Committees." canonical="/about/committees" />

<PageHeader title="Committees of the board" lead="Board committees constituted in compliance with the Companies Act and SEBI Listing Regulations.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Our story', href: '/about' }, { label: 'Committees' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container>
		<CommitteeList committees={boardCommittees} secretary={committeeSecretary} />
	</Container>
</Band>
