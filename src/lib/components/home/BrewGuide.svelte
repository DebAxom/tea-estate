<script lang="ts">
	import { Band, Container, LinkButton } from '#lib/components/ui';
	import { BrewTimer } from '#lib/components/tea';
</script>

<Band tone="cup">
	<Container>
		<div class="grid items-center gap-10 lg:grid-cols-12">
			<div class="lg:col-span-6">
				<h2 class="font-serif text-3xl font-medium text-paper md:text-4xl">How to brew Assam CTC</h2>
				<p class="mt-4 text-lg leading-relaxed text-paper/85">CTC stands for crush, tear, curl. Small, dense granules release colour and brisk Assam strength rapidly—three minutes for a clean hot cup, four for milk tea and chai, five when pouring over ice.</p>
				<div class="mt-7 flex flex-wrap gap-3">
					<LinkButton href="/tea/brew" variant="ghost-light">Full brew guide</LinkButton>
					<LinkButton href="/tea/health" variant="ghost-light">Tea &amp; health</LinkButton>
				</div>
			</div>
			<div class="lg:col-span-6">
				<BrewTimer />
			</div>
		</div>
	</Container>
</Band>
