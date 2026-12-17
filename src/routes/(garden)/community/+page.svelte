<script lang="ts">
	import { DocumentRow } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { communityPillars } from '#lib/data/community';
	import { documents } from '#lib/data/documents';
	import { sortDocuments } from '#lib/utils/documents';

	const csrDocs = $derived(sortDocuments(documents.filter((doc) => !doc.hidden && (doc.sourcePage === '/corporate-social-responsibility-programs.html' || doc.href.includes('policy-on-corporate-social-responsibility')))));
</script>

<SeoHead title="Community & CSR" description="Corporate Social Responsibility programmes, garden workforce welfare and Trustea certification at B & A Limited." canonical="/community" />

<PageHeader title="Community & CSR" lead="Workforce welfare, Trustea-verified production and annual Corporate Social Responsibility programmes across our Assam gardens.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Community' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container class="space-y-12">
		<div class="grid gap-6 md:grid-cols-3">
			{#each communityPillars as pillar (pillar.slug)}
				<article class="flex flex-col rounded-sm border border-rule bg-paper p-6">
					<h2 class="font-serif text-xl font-medium text-leaf">{pillar.title}</h2>
					<p class="mt-3 text-sm leading-relaxed text-ink">{pillar.summary}</p>
					<p class="mt-3 text-sm leading-relaxed text-silt">{pillar.detail}</p>
				</article>
			{/each}
		</div>

		<section aria-labelledby="csr-reports-heading" class="space-y-4">
			<h2 id="csr-reports-heading" class="font-serif text-2xl font-medium text-leaf">CSR policy &amp; annual programme reports</h2>
			<ul class="divide-y divide-rule rounded-sm border border-rule">
				{#each csrDocs as doc (doc.id)}
					<DocumentRow {doc} />
				{/each}
			</ul>
		</section>
	</Container>
</Band>
