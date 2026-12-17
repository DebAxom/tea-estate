<script lang="ts">
	import { Band, Container, LinkButton } from '#lib/components/ui';
	import { company } from '#lib/data/company';

	const quickLinks = [
		{ label: 'Financial results', href: '/investors/financials/results' },
		{ label: 'Annual reports', href: '/investors/financials/annual-report' },
		{ label: 'Corporate announcements', href: '/investors/announcements' },
		{ label: 'Investor contacts', href: '/investors/shareholder-services/contacts' }
	];
</script>

<Band tone="paper" spacing="compact" class="border-t border-rule">
	<Container>
		<div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
			<div>
				<h2 class="font-serif text-2xl font-medium text-leaf">Shareholders &amp; statutory disclosures</h2>
				<p class="mt-1 text-sm text-silt">
					BSE Scrip Code {company.bseScripCode} · ISIN {company.isin} — every statutory report, notice and policy in one ledger.
				</p>
			</div>
			<div class="flex flex-wrap items-center gap-3">
				{#each quickLinks as item (item.href)}
					<a href={item.href} class="rounded-sm border border-rule bg-mist px-3.5 py-2 text-sm font-medium text-leaf hover:border-liquor hover:text-liquor">
						{item.label}
					</a>
				{/each}
				<LinkButton href="/investors" variant="primary" size="sm">Open Investor Hub</LinkButton>
			</div>
		</div>
	</Container>
</Band>
