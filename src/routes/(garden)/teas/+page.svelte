<script lang="ts">
	import { page } from '$app/state';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { ProductFilters, ProductGrid, TradeEnquiryForm } from '#lib/components/teas';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { company } from '#lib/data/company';
	import { teas } from '#lib/data/products';
	import type { TeaNeedTag } from '#lib/types/product';

	let selectedNeed = $state<TeaNeedTag | 'all'>('all');
	let selectedGarden = $state('all');

	$effect(() => {
		const needParam = page.url.searchParams.get('need');
		if (needParam === 'morning' || needParam === 'milk-tea' || needParam === 'iced' || needParam === 'gift') {
			selectedNeed = needParam;
		}
		const gardenParam = page.url.searchParams.get('garden');
		if (gardenParam) {
			selectedGarden = gardenParam;
		}
	});

	const filteredTeas = $derived(
		teas.filter((tea) => {
			if (selectedNeed !== 'all' && !tea.tags.includes(selectedNeed)) return false;
			if (selectedGarden !== 'all' && !tea.gardens.includes(selectedGarden)) return false;
			return true;
		})
	);

	function resetFilters() {
		selectedNeed = 'all';
		selectedGarden = 'all';
	}
</script>

<SeoHead title="Our teas" description="Single-origin Gatoonga packaged Assam CTC tea and estate CTC offerings from B & A Limited's three certified processing centres." canonical="/teas" />

<PageHeader title="Our teas" lead="Black CTC teas grown across eight Assam gardens and manufactured at our ISO 22000:2018, FSSAI and Trustea-verified factories.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Our teas' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container class="space-y-8">
		<ProductFilters bind:selectedNeed bind:selectedGarden onReset={resetFilters} />
		<ProductGrid items={filteredTeas} />
	</Container>
</Band>

{#if company.commerce === 'trade'}
	<Band tone="paper">
		<Container width="reading">
			<TradeEnquiryForm />
		</Container>
	</Band>
{/if}
