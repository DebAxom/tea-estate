<script lang="ts">
	import { page } from '$app/state';
	import { ContactDetails } from '#lib/components/contact';
	import { InvestorContactCard } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { TradeEnquiryForm } from '#lib/components/teas';
	import { Band, Container, PageHeader } from '#lib/components/ui';

	let defaultTea = $state('');

	$effect(() => {
		const teaParam = page.url.searchParams.get('tea');
		if (teaParam) {
			defaultTea = teaParam;
		}
	});
</script>

<SeoHead title="Contact us" description="Registered office in Jorhat, corporate office in Kolkata, investor contacts and trade enquiry form for B & A Limited." canonical="/contact" />

<PageHeader title="Contact us" lead="Reach our tea gardens and registered office in Jorhat, our corporate office in Kolkata, or send a bulk trade enquiry.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container class="space-y-12">
		<ContactDetails />
		<div id="trade-enquiry" class="scroll-mt-28">
			<TradeEnquiryForm {defaultTea} />
		</div>
	</Container>
</Band>

<Band tone="paper" spacing="ledger">
	<Container>
		<InvestorContactCard />
	</Container>
</Band>
