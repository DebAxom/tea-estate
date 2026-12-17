<script lang="ts">
	import { Icon } from '#lib/components/ui';
	import type { GroupCompany } from '#lib/data/group-companies';

	interface Props {
		companies: GroupCompany[];
	}

	let { companies }: Props = $props();
</script>

<div class="grid gap-6 md:grid-cols-2">
	{#each companies as item (item.slug)}
		<article class="flex flex-col rounded-sm border border-rule bg-paper p-6">
			<div class="flex flex-wrap items-center justify-between gap-2">
				<span class="rounded-sm bg-mist px-2.5 py-1 text-xs font-medium text-leaf">
					{item.relationship}
				</span>
				{#if item.founded}
					<span class="text-xs text-silt tabular-nums">Est. {item.founded}</span>
				{/if}
			</div>
			<h2 class="mt-3 font-serif text-2xl font-medium text-leaf">{item.name}</h2>
			<p class="mt-1 text-sm font-medium text-liquor">{item.sector}</p>
			<p class="mt-1 text-xs text-silt">{item.location}</p>
			<p class="mt-3 flex-1 text-sm leading-relaxed text-ink">{item.summary}</p>
			{#if item.website}
				<div class="mt-5 border-t border-rule pt-4">
					<a href={item.website} target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 text-sm font-medium text-liquor hover:underline">
						<span>Visit {item.name}</span>
						<Icon name="external" class="h-3.5 w-3.5" />
						<span class="sr-only">(opens in new tab)</span>
					</a>
				</div>
			{/if}
		</article>
	{/each}
</div>
