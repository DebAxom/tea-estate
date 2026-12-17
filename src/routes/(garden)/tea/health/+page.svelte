<script lang="ts">
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { HealthArticle } from '#lib/components/tea';
	import { Band, Container, PageHeader } from '#lib/components/ui';
</script>

<SeoHead title="Tea & health" description="Tea polyphenols, antioxidants and general wellness context for black and green tea from Camellia sinensis." canonical="/tea/health" />

<PageHeader title="Tea & health" lead="What published food-chemistry research notes about tea polyphenols and everyday tea drinking.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Tea & wellness', href: '/tea' }, { label: 'Tea & health' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container>
		<HealthArticle />
	</Container>
</Band>
