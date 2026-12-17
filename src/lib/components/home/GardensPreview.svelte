<script lang="ts">
	import { Band, Container } from '#lib/components/ui';
	import { AssamMap, GardenTeaser } from '#lib/components/gardens';
	import { gardens } from '#lib/data/gardens';
</script>

<Band tone="mist">
	<Container>
		<div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
			<div class="max-w-2xl">
				<h2 class="font-serif text-3xl font-medium text-leaf md:text-4xl">Eight gardens on the South Bank</h2>
				<p class="mt-3 text-lg text-silt">Rooted in Golaghat, Jorhat and Charaideo (Sibsagar) across the prime tea-growing belt of Upper Assam.</p>
			</div>
			<a href="/gardens" class="text-sm font-medium text-liquor underline-offset-4 hover:underline"> All eight gardens </a>
		</div>

		<div class="mt-10 space-y-8">
			<AssamMap />
			<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{#each gardens as garden (garden.slug)}
					<GardenTeaser {garden} />
				{/each}
			</div>
		</div>
	</Container>
</Band>
