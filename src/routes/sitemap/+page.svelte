<script lang="ts">
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { footerGroups } from '#lib/data/navigation';
	import { gardens } from '#lib/data/gardens';
	import { teas } from '#lib/data/products';
</script>

<SeoHead title="Sitemap" description="Complete directory of pages across B & A Limited's consumer and investor sections." canonical="/sitemap" />

<PageHeader title="Sitemap" lead="All pages across B & A Limited.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Sitemap' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist" spacing="ledger">
	<Container class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
		{#each footerGroups as group (group.title)}
			<section class="rounded-sm border border-rule bg-paper p-6">
				<h2 class="font-serif text-xl font-medium text-leaf">{group.title}</h2>
				<ul class="mt-3 space-y-2 text-sm">
					{#each group.links as link (link.href)}
						<li>
							<a href={link.href} class="text-ink hover:text-liquor hover:underline">{link.label}</a>
						</li>
					{/each}
				</ul>
			</section>
		{/each}

		<section class="rounded-sm border border-rule bg-paper p-6">
			<h2 class="font-serif text-xl font-medium text-leaf">Gardens</h2>
			<ul class="mt-3 space-y-2 text-sm">
				{#each gardens as garden (garden.slug)}
					<li>
						<a href="/gardens/{garden.slug}" class="text-ink hover:text-liquor hover:underline">
							{garden.name}
						</a>
					</li>
				{/each}
			</ul>
		</section>

		<section class="rounded-sm border border-rule bg-paper p-6">
			<h2 class="font-serif text-xl font-medium text-leaf">Teas</h2>
			<ul class="mt-3 space-y-2 text-sm">
				{#each teas as tea (tea.slug)}
					<li>
						<a href="/teas/{tea.slug}" class="text-ink hover:text-liquor hover:underline">
							{tea.name}
						</a>
					</li>
				{/each}
			</ul>
		</section>
	</Container>
</Band>
