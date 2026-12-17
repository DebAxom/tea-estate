<script lang="ts">
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { BrewSteps, BrewTimer } from '#lib/components/tea';
	import { Band, Container, PageHeader } from '#lib/components/ui';
</script>

<SeoHead title="How to brew Assam tea" description="Step-by-step brewing instructions and an interactive brew timer for hot Assam CTC, milk tea and iced tea." canonical="/tea/brew" />

<PageHeader title="How to brew" lead="Fresh cold water brought to a rolling boil, a warmed pot and the right steep time bring out the clean briskness of Assam CTC.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Tea & wellness', href: '/tea' }, { label: 'How to brew' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container>
		<div class="grid items-start gap-10 lg:grid-cols-12">
			<div class="lg:col-span-7">
				<h2 class="mb-5 font-serif text-2xl font-medium text-leaf">Four steps to a clean cup</h2>
				<BrewSteps />
			</div>
			<div class="lg:col-span-5">
				<BrewTimer />
			</div>
		</div>
	</Container>
</Band>
