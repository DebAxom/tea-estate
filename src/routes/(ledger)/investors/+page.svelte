<script lang="ts">
	import { DocumentGroup, DocumentRow, DocumentSearch, InvestorContactCard } from '#lib/components/investors';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { company } from '#lib/data/company';
	import { documents } from '#lib/data/documents';
	import { sortDocuments, visibleDocuments } from '#lib/utils/documents';

	const allVisible = $derived(visibleDocuments(documents));

	const financialsDocs = $derived(allVisible.filter((d) => d.category === 'financials'));
	const governanceDocs = $derived(allVisible.filter((d) => d.category === 'governance' || d.category === 'policies'));
	const shareholderDocs = $derived(allVisible.filter((d) => d.category === 'shareholder-services'));
	const noticesDocs = $derived(allVisible.filter((d) => d.category === 'notices' || d.category === 'constitutional' || d.category === 'other'));

	const latestResults = $derived(sortDocuments(allVisible.filter((d) => d.sourcePage === '/financial-results.html'))[0]);
	const latestAnnouncement = $derived(sortDocuments(allVisible.filter((d) => d.sourcePage === '/corporate-announcements.html'))[0]);
	const latestNotice = $derived(sortDocuments(allVisible.filter((d) => d.sourcePage === '/notice.html'))[0]);
	const latestStrip = $derived([latestResults, latestAnnouncement, latestNotice].filter(Boolean));

	const quickSections = [
		{ label: 'Financial results', href: '/investors/financials/results' },
		{ label: 'Annual reports', href: '/investors/financials/annual-report' },
		{ label: 'Annual returns (MGT-7)', href: '/investors/financials/annual-return' },
		{ label: 'Shareholding pattern', href: '/investors/financials/shareholding' },
		{ label: 'Subsidiary reports', href: '/investors/financials/subsidiary-reports' },
		{ label: 'Corporate governance', href: '/investors/governance/quarterly-report' },
		{ label: 'Independent directors', href: '/investors/governance/independent-directors' },
		{ label: 'Familiarisation', href: '/investors/governance/familiarisation' },
		{ label: 'Scrutinizer reports', href: '/investors/governance/scrutinizer' },
		{ label: 'Policies', href: '/policies' },
		{ label: 'Unpaid dividend & IEPF', href: '/investors/shareholder-services/unpaid-dividend' },
		{ label: 'Investor contacts', href: '/investors/shareholder-services/contacts' },
		{ label: 'General meeting notices', href: '/investors/notices' },
		{ label: 'Corporate announcements', href: '/investors/announcements' }
	];
</script>

<SeoHead title="Investors" description="Statutory filings, financial results, annual reports, governance disclosures, policies and shareholder services of B & A Limited (BSE: 508136)." canonical="/investors" />

<PageHeader mode="ledger" title="Investors" lead={`Statutory filings, financial reports, governance records and shareholder services for ${company.name} (BSE Scrip Code ${company.bseScripCode}, ISIN ${company.isin}).`}>
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Investors' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist" spacing="ledger">
	<Container class="space-y-10">
		<DocumentSearch documents={allVisible} />

		<nav aria-label="Investor sections" class="flex flex-wrap gap-2">
			{#each quickSections as link (link.href)}
				<a href={link.href} class="rounded-sm border border-rule bg-paper px-3 py-1.5 text-sm font-medium text-leaf hover:border-liquor hover:text-liquor">
					{link.label}
				</a>
			{/each}
		</nav>

		{#if latestStrip.length}
			<section aria-labelledby="latest-filings" class="space-y-3">
				<h2 id="latest-filings" class="font-serif text-xl font-medium text-leaf">Latest filings</h2>
				<ul class="divide-y divide-rule rounded-sm border border-rule">
					{#each latestStrip as doc (doc.id)}
						<DocumentRow {doc} showSubGroup />
					{/each}
				</ul>
			</section>
		{/if}

		<DocumentGroup id="financials" title="Financials" description="Quarterly and annual results, annual reports, Form MGT-7 returns, shareholding patterns and subsidiary disclosures." documents={financialsDocs} />

		<DocumentGroup id="governance" title="Governance & policies" description="Quarterly corporate governance reports, independent directors' appointment letters, familiarisation programmes, scrutinizer reports and Board policies." documents={governanceDocs} />

		<DocumentGroup id="shareholder-services" title="Shareholder services" description="Unpaid dividend and IEPF lists, PAN/KYC/nomination guidance, demat notices, BSE dispute resolution and general shareholder information." documents={shareholderDocs} />

		<DocumentGroup id="notices" title="Notices, announcements & constitutional documents" description="AGM/EGM notices, BSE corporate announcements and the Memorandum and Articles of Association." documents={noticesDocs} />

		<section aria-labelledby="investor-contacts-summary" class="space-y-4">
			<div class="flex flex-wrap items-baseline justify-between gap-2">
				<h2 id="investor-contacts-summary" class="font-serif text-2xl font-medium text-leaf">Investor contacts</h2>
				<a href="/investors/shareholder-services/contacts" class="text-sm font-medium text-liquor hover:underline"> Dedicated contacts page </a>
			</div>
			<InvestorContactCard />
		</section>
	</Container>
</Band>
