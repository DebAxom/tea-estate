<script lang="ts">
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';

	const guides = [
		{
			title: 'How tea is made',
			href: '/tea/how-tea-is-made',
			summary: 'Follow fresh Assam green leaf through withering, CTC rolling, fermentation, VFBD drying, sorting and tasting.'
		},
		{
			title: 'How to brew',
			href: '/tea/brew',
			summary: 'Water temperature, leaf measures and an interactive brew timer for hot tea, milk tea and iced tea.'
		},
		{
			title: 'Tea & health',
			href: '/tea/health',
			summary: 'How black tea polyphenols and antioxidants fit into an active, balanced daily routine.'
		},
		{
			title: 'Tea recipes',
			href: '/tea/recipes',
			summary: 'Classic hot Assam, fresh lemon tea, mint-and-lemon iced tea and hot spiced afternoon tea.'
		}
	];
</script>

<SeoHead title="Tea & wellness" description="Learn how Assam CTC tea is made, how to brew it cleanly, tea nutrition science and everyday recipes." canonical="/tea" />

<PageHeader title="Tea & wellness" lead="Everything you need to understand, brew and enjoy single-origin Assam CTC tea.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Tea & wellness' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container>
		<div class="grid gap-6 md:grid-cols-2">
			{#each guides as guide (guide.href)}
				<a href={guide.href} class="group rounded-sm border border-rule bg-paper p-7 transition-colors hover:border-liquor">
					<h2 class="font-serif text-2xl font-medium text-leaf group-hover:text-liquor">{guide.title}</h2>
					<p class="mt-3 text-base leading-relaxed text-ink">{guide.summary}</p>
					<span class="mt-5 inline-block text-sm font-medium text-liquor underline-offset-4 group-hover:underline"> Read guide </span>
				</a>
			{/each}
		</div>
	</Container>
</Band>
