<script lang="ts">
	import { Figure, LinkButton } from '#lib/components/ui';
	import { company } from '#lib/data/company';
	import { gardens } from '#lib/data/gardens';
	import type { Tea } from '#lib/types/product';

	interface Props {
		tea: Tea;
	}

	let { tea }: Props = $props();

	const sourceGardens = $derived(gardens.filter((g) => tea.gardens.includes(g.slug)));
</script>

<div class="grid gap-10 lg:grid-cols-12">
	<div class="lg:col-span-5">
		<Figure src={tea.image?.src} alt={tea.image?.alt ?? `${tea.name} — dry CTC granules and brewed Assam liquor`} photoTodo={`High-resolution tea leaf and cup photograph for ${tea.name}`} tone="cup" aspect="portrait" />
	</div>

	<div class="space-y-8 lg:col-span-7">
		<div>
			<p class="text-sm font-medium text-silt">{tea.subtitle}</p>
			<p class="mt-4 font-sans text-lg leading-relaxed text-ink">{tea.description}</p>
		</div>

		<div class="rounded-sm border border-rule bg-paper p-6">
			<h2 class="font-serif text-xl font-medium text-leaf">In the cup</h2>
			<p class="mt-2 text-base leading-relaxed text-ink">{tea.tastingNotes}</p>

			<dl class="mt-6 grid gap-4 border-t border-rule pt-5 sm:grid-cols-3">
				<div>
					<dt class="text-xs font-medium text-silt">Water temperature</dt>
					<dd class="mt-1 font-serif text-xl text-leaf">{tea.brewing.tempC}°C (rolling boil)</dd>
				</div>
				<div>
					<dt class="text-xs font-medium text-silt">Steep time</dt>
					<dd class="mt-1 font-serif text-xl text-leaf">{tea.brewing.minutes} min</dd>
				</div>
				<div>
					<dt class="text-xs font-medium text-silt">Measure</dt>
					<dd class="mt-1 text-sm font-medium text-ink">{tea.brewing.dose}</dd>
				</div>
			</dl>
			{#if tea.brewing.note}
				<p class="mt-4 text-sm text-silt">{tea.brewing.note}</p>
			{/if}
		</div>

		<div id="availability" class="rounded-sm border border-rule bg-paper p-6">
			<h2 class="font-serif text-xl font-medium text-leaf">Origin &amp; availability</h2>
			{#if tea.packNote}
				<p class="mt-2 text-base text-ink">{tea.packNote}</p>
			{/if}
			<div class="mt-4">
				<p class="text-sm font-medium text-silt">Gardens represented</p>
				<ul class="mt-2 flex flex-wrap gap-2">
					{#each sourceGardens as garden (garden.slug)}
						<li>
							<a href="/gardens/{garden.slug}" class="inline-block rounded-sm border border-rule bg-mist px-3 py-1.5 text-sm font-medium text-leaf hover:border-liquor hover:text-liquor">
								{garden.name} ({garden.district})
							</a>
						</li>
					{/each}
				</ul>
			</div>
			<div class="mt-6 flex flex-wrap gap-3">
				{#if company.commerce !== 'none'}
					<LinkButton href="/contact?tea={encodeURIComponent(tea.name)}#trade-enquiry" variant="primary">
						{tea.availability === 'retail' ? 'Enquire about stockists & packs' : 'Send trade enquiry'}
					</LinkButton>
				{/if}
				<LinkButton href="/tea/brew" variant="secondary">Open interactive brew timer</LinkButton>
			</div>
		</div>
	</div>
</div>
