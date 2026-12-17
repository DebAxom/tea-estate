<script lang="ts">
	import { Band, Container, Icon } from '#lib/components/ui';
	import { newsItems } from '#lib/data/news';

	const visibleNews = newsItems.slice(0, 3);
</script>

<Band tone="mist">
	<Container>
		<div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
			<div class="max-w-2xl">
				<h2 class="font-serif text-3xl font-medium text-leaf md:text-4xl">Recent milestones</h2>
				<p class="mt-3 text-lg text-silt">Garden acquisitions, retail tea expansion and estate developments across Assam.</p>
			</div>
			<a href="/investors/announcements" class="text-sm font-medium text-liquor underline-offset-4 hover:underline"> Statutory announcements </a>
		</div>

		<div class="mt-10 grid gap-6 md:grid-cols-3">
			{#each visibleNews as item (item.slug)}
				<article class="flex h-full flex-col rounded-sm border border-rule bg-paper p-6">
					<p class="text-xs font-medium text-silt">{item.category} · {item.date}</p>
					<h3 class="mt-2 font-serif text-xl font-medium text-leaf">{item.title}</h3>
					<p class="mt-3 flex-1 text-sm leading-relaxed text-ink">{item.summary}</p>
					<div class="mt-5 border-t border-rule pt-4">
						{#if item.external}
							<a href={item.href} target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 text-sm font-medium text-liquor hover:underline">
								<span>Read report (PDF)</span>
								<Icon name="external" class="h-3.5 w-3.5" />
								<span class="sr-only">(opens in new tab)</span>
							</a>
						{:else}
							<a href={item.href} class="text-sm font-medium text-liquor underline-offset-4 hover:underline"> Read more </a>
						{/if}
					</div>
				</article>
			{/each}
		</div>
	</Container>
</Band>
