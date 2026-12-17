<script lang="ts">
	import { Figure } from '#lib/components/ui';
	import type { Garden } from '#lib/types/garden';

	interface Props {
		garden: Garden;
	}

	let { garden }: Props = $props();
</script>

<article class="flex flex-col rounded-sm border border-rule bg-paper">
	<Figure src={garden.image?.src} alt={garden.image?.alt ?? `${garden.name} in ${garden.district} district, Assam`} photoTodo={`Landscape portrait of ${garden.name} (${garden.district})`} tone="leaf" aspect="video" />
	<div class="flex flex-1 flex-col p-6">
		<div class="flex flex-wrap items-center justify-between gap-2">
			<p class="text-xs font-medium text-silt">{garden.district} district</p>
			{#if garden.hasFactory}
				<span class="rounded-sm bg-mist px-2 py-0.5 text-xs font-medium text-leaf">
					{garden.factoryStatus === 'upcoming' ? 'Factory upcoming' : 'Tea processing centre'}
				</span>
			{/if}
		</div>
		<h2 class="mt-2 font-serif text-2xl font-medium text-leaf">
			<a href="/gardens/{garden.slug}" class="hover:text-liquor hover:underline">{garden.name}</a>
		</h2>
		<p class="mt-3 flex-1 text-sm leading-relaxed text-ink">{garden.description}</p>

		<dl class="mt-5 grid grid-cols-2 gap-4 border-t border-rule pt-4 text-xs tabular-nums">
			<div>
				<dt class="text-silt">Area under tea</dt>
				<dd class="mt-0.5 font-semibold text-leaf">{garden.areaUnderTeaHa ?? '—'} ha</dd>
			</div>
			<div>
				<dt class="text-silt">Gross area</dt>
				<dd class="mt-0.5 font-semibold text-leaf">{garden.grossAreaHa ?? '—'} ha</dd>
			</div>
		</dl>

		<div class="mt-5">
			<a href="/gardens/{garden.slug}" class="text-sm font-medium text-liquor underline-offset-4 hover:underline">
				Explore {garden.name}
			</a>
		</div>
	</div>
</article>
