<script lang="ts">
	import { Icon } from '#lib/components/ui';
	import type { CommunityPillar as CommunityPillarData } from '#lib/data/community';

	interface Props {
		pillar: CommunityPillarData;
	}

	let { pillar }: Props = $props();
</script>

<article class="flex h-full flex-col rounded-sm border border-rule bg-mist/60 p-6">
	<h3 class="font-serif text-xl font-medium text-leaf">{pillar.title}</h3>
	<p class="mt-3 flex-1 text-sm leading-relaxed text-ink">{pillar.summary}</p>
	<div class="mt-5 border-t border-rule pt-4">
		{#if pillar.external}
			<a href={pillar.href} target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 text-sm font-medium text-liquor underline-offset-4 hover:underline">
				<span>{pillar.linkLabel}</span>
				<Icon name="external" class="h-3.5 w-3.5" />
				<span class="sr-only">(opens in new tab)</span>
			</a>
		{:else}
			<a href={pillar.href} class="text-sm font-medium text-liquor underline-offset-4 hover:underline">
				{pillar.linkLabel}
			</a>
		{/if}
	</div>
</article>
