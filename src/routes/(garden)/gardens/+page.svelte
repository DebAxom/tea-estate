<script lang="ts">
	import { AssamMap, GardenList } from '#lib/components/gardens';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { gardens } from '#lib/data/gardens';
</script>

<SeoHead title="Our gardens" description="Explore B & A Limited's eight Assam tea gardens across Golaghat, Jorhat and Charaideo (Sibsagar): Barasali, Gatoonga, Kuhum, Mokrung, Salkathoni, Samaguri, Sangsua and Moheema." canonical="/gardens" />

<PageHeader title="Our gardens" lead="Eight tea estates across the South Bank of the Brahmaputra in Upper Assam, producing around 5.5 million kg of black CTC tea each year.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Our gardens' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container class="space-y-12">
		<AssamMap />
		<GardenList items={gardens} />
	</Container>
</Band>
