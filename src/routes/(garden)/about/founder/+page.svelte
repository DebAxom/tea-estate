<script lang="ts">
	import { ProfileLayout } from '#lib/components/about';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { founderProfile } from '#lib/data/people';
</script>

<SeoHead title="Founder — Hemendra Prasad Barooah" description={founderProfile.summary} canonical="/about/founder" />

<PageHeader title={founderProfile.name} lead={founderProfile.title}>
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Our story', href: '/about' }, { label: 'Founder' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container>
		<ProfileLayout name={founderProfile.name} role={founderProfile.title} years={founderProfile.years} summary={founderProfile.summary} paragraphs={founderProfile.paragraphs} image={founderProfile.image} photoTodo="Archival portrait of Late Hemendra Prasad Barooah" />
	</Container>
</Band>
