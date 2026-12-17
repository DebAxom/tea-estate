<script lang="ts">
	import { GroupCompanyList } from '#lib/components/about';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, LinkButton, PageHeader } from '#lib/components/ui';
	import { groupCompanies } from '#lib/data/group-companies';
</script>

<SeoHead title="Group companies" description="Subsidiary and group companies of the B&A Group: B & A Packaging India Ltd., Assam Tea Brokers Pvt. Ltd., Heritage North East Pvt. Ltd. and Kaziranga Golf Resort." canonical="/about/group" />

<PageHeader title="Group companies" lead="Enterprises promoted within the B&A Group across industrial packaging, tea broking, heritage tourism and hospitality.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Our story', href: '/about' }, { label: 'Group companies' }]} />
	{/snippet}
	{#snippet actions()}
		<LinkButton href="/investors/financials/subsidiary-reports" variant="secondary" size="sm">Subsidiary annual reports</LinkButton>
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container>
		<GroupCompanyList companies={groupCompanies} />
	</Container>
</Band>
