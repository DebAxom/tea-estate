<script lang="ts">
	import { Band, Container, LinkButton } from '#lib/components/ui';
	import { TradeEnquiryForm } from '#lib/components/teas';
	import { company } from '#lib/data/company';
</script>

<Band tone="paper">
	<Container>
		<div class="grid gap-10 lg:grid-cols-12">
			<div class="lg:col-span-5">
				<h2 class="font-serif text-3xl font-medium text-leaf md:text-4xl">Where to buy &amp; trade enquiries</h2>
				<p class="mt-4 text-base leading-relaxed text-ink">
					B &amp; A Limited sells most of its output through Indian public tea auctions and bulk trade channels in traceable Kraft paper sack invoices, alongside packaged retail tea under the <strong>Gatoonga</strong> brand in Assam.
				</p>
				<div class="mt-6 flex flex-wrap gap-3">
					<LinkButton href="/teas/gatoonga-packaged-ctc" variant="secondary">About Gatoonga retail tea</LinkButton>
					<LinkButton href="/contact" variant="primary">Contact offices</LinkButton>
				</div>
			</div>

			<div class="lg:col-span-7">
				{#if company.commerce === 'retail'}
					<div class="rounded-sm border border-rule bg-mist p-6">
						<h3 class="font-serif text-xl font-medium text-leaf">Retail availability</h3>
						<p class="mt-2 text-sm text-ink">Gatoonga packaged single-origin Assam CTC is distributed across Assam retail markets with phased national expansion.</p>
					</div>
				{:else if company.commerce === 'trade'}
					<TradeEnquiryForm />
				{:else}
					<div class="rounded-sm border border-rule bg-mist p-6">
						<h3 class="font-serif text-xl font-medium text-leaf">Direct enquiries</h3>
						<p class="mt-2 text-sm text-ink">Reach our corporate office in Kolkata or registered office in Jorhat for product and auction enquiries.</p>
						<div class="mt-4">
							<LinkButton href="/contact" variant="primary">Enquire</LinkButton>
						</div>
					</div>
				{/if}
			</div>
		</div>
	</Container>
</Band>
