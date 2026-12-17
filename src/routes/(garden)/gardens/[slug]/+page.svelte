<script lang="ts">
	import { GardenFacts } from '#lib/components/gardens';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, Figure, LinkButton, PageHeader, Prose } from '#lib/components/ui';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<SeoHead title={data.garden.name} description={data.garden.description} canonical={`/gardens/${data.garden.slug}`} />

<PageHeader title={data.garden.name} lead={`${data.garden.district} district · ${data.garden.postOffice ?? 'Assam'}`}>
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Our gardens', href: '/gardens' }, { label: data.garden.name }]} />
	{/snippet}
	{#snippet actions()}
		<LinkButton href={`/teas?garden=${data.garden.slug}`} variant="secondary" size="sm">Teas from this garden</LinkButton>
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container>
		<div class="grid gap-10 lg:grid-cols-12">
			<div class="space-y-8 lg:col-span-7">
				<Figure src={data.garden.image?.src} alt={data.garden.image?.alt ?? `${data.garden.name} tea bushes and shade trees in ${data.garden.district}`} photoTodo={`Portrait of ${data.garden.name} (${data.garden.district}, Assam)`} tone="leaf" aspect="video" />
				<Prose>
					<p>{data.garden.description}</p>
					<h2>Estate highlights</h2>
					<ul>
						{#each data.garden.highlights as highlight (highlight)}
							<li>{highlight}</li>
						{/each}
					</ul>
				</Prose>
			</div>
			<div class="lg:col-span-5">
				<GardenFacts garden={data.garden} />
			</div>
		</div>
	</Container>
</Band>
