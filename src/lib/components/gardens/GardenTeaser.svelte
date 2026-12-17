<script lang="ts">
	import type { Garden } from '#lib/types/garden';

	interface Props {
		garden: Garden;
		dark?: boolean;
	}

	let { garden, dark = false }: Props = $props();
</script>

<a href="/gardens/{garden.slug}" class="group block rounded-sm border p-5 transition-colors {dark ? 'border-paper/20 bg-paper/5 text-paper hover:border-flush hover:bg-paper/10' : 'border-rule bg-paper text-ink hover:border-liquor'}">
	<div class="flex items-start justify-between gap-3">
		<div>
			<h3 class="font-serif text-lg font-medium {dark ? 'text-paper group-hover:text-flush' : 'text-leaf group-hover:text-liquor'}">
				{garden.name}
			</h3>
			<p class="mt-0.5 text-sm {dark ? 'text-paper/75' : 'text-silt'}">{garden.district} district</p>
		</div>
		{#if garden.hasFactory}
			<span class="rounded-sm px-2 py-0.5 text-xs font-medium {dark ? 'bg-flush/20 text-flush' : 'bg-mist text-leaf'}">
				{garden.factoryStatus === 'upcoming' ? 'New factory' : 'Factory'}
			</span>
		{/if}
	</div>
	{#if garden.areaUnderTeaHa}
		<p class="mt-3 text-xs tabular-nums {dark ? 'text-paper/70' : 'text-silt'}">
			{garden.areaUnderTeaHa} ha under tea
		</p>
	{/if}
</a>
