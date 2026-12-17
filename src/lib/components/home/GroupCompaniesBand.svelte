<script lang="ts">
	import { Band, Container } from '#lib/components/ui';
	import { groupCompanies } from '#lib/data/group-companies';
</script>

<Band tone="mist">
	<Container>
		<div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
			<div class="max-w-2xl">
				<h2 class="font-serif text-3xl font-medium text-leaf md:text-4xl">The B&amp;A Group family</h2>
				<p class="mt-3 text-lg text-silt">Founded by Late Hemendra Prasad Barooah across tea cultivation, industrial packaging, tea broking and Assam heritage hospitality.</p>
			</div>
			<a href="/about/group" class="text-sm font-medium text-liquor underline-offset-4 hover:underline"> Explore group companies </a>
		</div>

		<div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
			{#each groupCompanies as member (member.slug)}
				<div class="rounded-sm border border-rule bg-paper p-5">
					<p class="text-xs font-medium text-silt">{member.relationship}</p>
					<h3 class="mt-1.5 font-serif text-lg font-medium text-leaf">{member.name}</h3>
					<p class="mt-1 text-sm text-liquor">{member.sector}</p>
					<p class="mt-2.5 text-xs leading-relaxed text-silt">{member.location}</p>
				</div>
			{/each}
		</div>
	</Container>
</Band>
