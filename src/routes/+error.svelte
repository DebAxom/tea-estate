<script lang="ts">
	import { page } from '$app/state';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, LinkButton } from '#lib/components/ui';
</script>

<SeoHead title={`Page not found (${page.status})`} description="The requested page could not be found on B & A Limited." />

<Band tone="mist">
	<Container width="reading" class="space-y-6">
		<p class="text-sm font-medium text-liquor tabular-nums">Error {page.status}</p>
		<h1 class="font-serif text-3xl font-medium text-leaf md:text-4xl">
			{page.status === 404 ? 'This page could not be found' : 'Something went wrong'}
		</h1>
		<p class="text-base leading-relaxed text-ink">
			{page.error?.message ?? 'The link may be out of date, or the page may have moved during our site redesign.'}
		</p>
		<div class="flex flex-wrap gap-3 pt-2">
			<LinkButton href="/" variant="primary">Return home</LinkButton>
			<LinkButton href="/investors" variant="secondary">Investor hub</LinkButton>
			<LinkButton href="/sitemap" variant="secondary">Sitemap</LinkButton>
		</div>
	</Container>
</Band>
