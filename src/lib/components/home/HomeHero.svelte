<script lang="ts">
	import { Container, LinkButton } from '#lib/components/ui';
	import { company } from '#lib/data/company';
</script>

<!-- TODO: photo: early morning mist over B & A Limited's Assam tea gardens during plucking -->
<section class="relative overflow-hidden bg-leaf py-24 text-paper md:py-36">
	<Container>
		<div class="max-w-4xl">
			<p class="text-sm font-medium text-flush">Upper Assam · Golaghat, Jorhat &amp; Sibsagar</p>
			<h1 class="mt-4 font-serif text-4xl leading-[1.06] font-medium tracking-tight text-paper sm:text-6xl xl:text-[5.5rem]">
				{company.tagline}
			</h1>
			<p class="mt-6 max-w-2xl text-lg leading-relaxed text-paper/85 md:text-xl">Eight tea gardens on the South Bank of the Brahmaputra, three certified CTC processing centres, and single-origin Assam tea from garden to cup.</p>
			<div class="mt-9 flex flex-wrap gap-4">
				<LinkButton href="/teas" variant="primary">Explore our teas</LinkButton>
				<LinkButton href="/gardens" variant="ghost-light">Visit our gardens</LinkButton>
			</div>
		</div>
	</Container>
</section>
