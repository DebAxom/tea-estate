<script lang="ts">
	import { Band, Container } from '#lib/components/ui';
	import { needFilters } from '#lib/data/products';
</script>

<Band tone="mist">
	<Container>
		<div class="max-w-2xl">
			<h2 class="font-serif text-3xl font-medium text-leaf md:text-4xl">Find your cup</h2>
			<p class="mt-3 text-lg text-silt">Browse our Assam CTC teas by how you brew and drink them every day.</p>
		</div>

		<div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
			{#each needFilters as need (need.key)}
				<a href="/teas?need={need.key}" class="group flex flex-col justify-between rounded-sm border border-rule bg-paper p-6 transition-colors hover:border-liquor">
					<div>
						<h3 class="font-serif text-xl font-medium text-leaf group-hover:text-liquor">
							{need.label}
						</h3>
						<p class="mt-2.5 text-sm leading-relaxed text-ink">{need.description}</p>
					</div>
					<span class="mt-6 text-sm font-medium text-liquor underline-offset-4 group-hover:underline"> View teas </span>
				</a>
			{/each}
		</div>
	</Container>
</Band>
