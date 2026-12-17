<script lang="ts">
	import { GardenToCup } from '#lib/components/home';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Glossary } from '#lib/components/tea';
	import { Band, Container, PageHeader } from '#lib/components/ui';
</script>

<SeoHead title="How tea is made" description="How B & A Limited manufactures Assam black CTC tea across seven stages from plucking to Kolkata tasting and traceable invoices." canonical="/tea/how-tea-is-made" />

<PageHeader title="How tea is made" lead="From hand-plucked Assam leaf to Crush, Tear, Curl granules—every stage inside our FSSAI, ISO 22000:2018 and Trustea-verified factories.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Tea & wellness', href: '/tea' }, { label: 'How tea is made' }]} />
	{/snippet}
</PageHeader>

<GardenToCup detailed />

<Band tone="paper">
	<Container class="space-y-6">
		<div class="max-w-2xl">
			<h2 class="font-serif text-3xl font-medium text-leaf">Tea glossary</h2>
			<p class="mt-2 text-base text-silt">Key terms used across Assam estates, factories and tasting rooms.</p>
		</div>
		<Glossary />
	</Container>
</Band>
