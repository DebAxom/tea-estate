<script lang="ts">
	import { Figure, LinkButton } from '#lib/components/ui';
	import { company } from '#lib/data/company';
	import { gardens } from '#lib/data/gardens';
	import type { Tea } from '#lib/types/product';

	interface Props {
		tea: Tea;
		compact?: boolean;
	}

	let { tea, compact = false }: Props = $props();

	const gardenNames = $derived(tea.gardens.map((slug) => gardens.find((g) => g.slug === slug)?.name ?? slug).join(', '));

	const actionLabel = $derived(tea.availability === 'retail' && company.commerce !== 'none' ? 'Where to buy' : company.commerce === 'trade' ? 'Trade enquiry' : 'Enquire');

	const actionHref = $derived(tea.availability === 'retail' && company.commerce === 'retail' ? `/teas/${tea.slug}#availability` : `/contact?tea=${encodeURIComponent(tea.name)}#trade-enquiry`);
</script>

<article class="flex h-full snap-start flex-col rounded-sm border border-rule bg-paper {compact ? 'min-w-[17rem] sm:min-w-[19rem] lg:min-w-0' : ''}">
	<Figure src={tea.image?.src} alt={tea.image?.alt ?? `${tea.name} — brewed Assam CTC liquor`} photoTodo={`Pour and dry leaf close-up for ${tea.name}`} tone="cup" aspect="video" />

	<div class="flex flex-1 flex-col p-6">
		<p class="text-xs font-medium text-silt">{gardenNames}</p>
		<h3 class="mt-1.5 font-serif text-xl font-medium text-leaf">
			<a href="/teas/{tea.slug}" class="hover:text-liquor hover:underline">{tea.name}</a>
		</h3>
		<p class="mt-1 text-sm text-silt">{tea.subtitle}</p>
		<p class="mt-3 flex-1 text-sm leading-relaxed text-ink">{tea.tastingNotes}</p>

		<div class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
			<a href="/teas/{tea.slug}" class="text-sm font-medium text-leaf underline-offset-4 hover:text-liquor hover:underline"> Details & brewing </a>
			<LinkButton href={actionHref} variant="primary" size="sm">
				{actionLabel}
			</LinkButton>
		</div>
	</div>
</article>
