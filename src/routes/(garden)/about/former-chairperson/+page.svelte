<script lang="ts">
	import { ProfileLayout } from '#lib/components/about';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { formerChairpersonProfile } from '#lib/data/people';
</script>

<SeoHead title="Former Chairperson — Mrs. Anuradha Farley" description={formerChairpersonProfile.summary} canonical="/about/former-chairperson" />

<PageHeader title={formerChairpersonProfile.name} lead={formerChairpersonProfile.title}>
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Our story', href: '/about' }, { label: 'Former Chairperson' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container>
		<ProfileLayout name={formerChairpersonProfile.name} role={formerChairpersonProfile.title} years={formerChairpersonProfile.years} summary={formerChairpersonProfile.summary} paragraphs={formerChairpersonProfile.paragraphs} photoTodo="Portrait of Former Chairperson Mrs. Anuradha Farley" />
	</Container>
</Band>
