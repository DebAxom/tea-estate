<script lang="ts">
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { ProductDetail } from '#lib/components/teas';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { company } from '#lib/data/company';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const productJsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'Product',
		name: data.tea.name,
		description: data.tea.description,
		brand: {
			'@type': 'Brand',
			name: company.name
		},
		category: 'Assam Black CTC Tea'
	});
</script>

<SeoHead title={data.tea.name} description={data.tea.description} canonical={`/teas/${data.tea.slug}`} jsonLd={productJsonLd} />

<PageHeader title={data.tea.name} lead={data.tea.tastingNotes}>
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Our teas', href: '/teas' }, { label: data.tea.name }]} />
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container>
		<ProductDetail tea={data.tea} />
	</Container>
</Band>
