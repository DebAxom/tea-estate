<script lang="ts">
	import { Timeline } from '#lib/components/about';
	import type { TimelineEvent } from '#lib/types/person';
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { Band, Container, LinkButton, PageHeader, Prose } from '#lib/components/ui';

	const milestones: TimelineEvent[] = [
		{
			year: '1915',
			title: 'Incorporation as Barasali Tea Company',
			detail: 'Originally incorporated in Assam as Barasali Tea Company, laying the foundation for over a century of South Bank tea cultivation.'
		},
		{
			year: '1950',
			title: 'Re-established by Late Hemendra Prasad Barooah',
			detail: 'Fresh from earning his Harvard Business School MBA in 1949, H. P. Barooah joined the family plantation business in 1950, modernised the gardens and led B & A Limited to become the first Assamese family-promoted company listed on public stock exchanges.'
		},
		{
			year: '1970–2009',
			title: 'Growth of the B&A Group family',
			detail: 'Expanded into tea broking (Assam Tea Brokers Pvt. Ltd., 1970), industrial paper sacks (B & A Packaging India Ltd., 1986), heritage tea bungalows (Heritage North East Pvt. Ltd., 1999) and Kaziranga Golf Resort at Sangsua (2009).'
		},
		{
			year: '2013–2023',
			title: 'Stewardship of Mrs. Anuradha Farley',
			detail: 'Following the passing of H. P. Barooah in 2013, Mrs. Anuradha Farley served as Chairperson for a decade until 2023, succeeded by Chairman Mr. Robin Aidan Farley.'
		},
		{
			year: '2024',
			title: 'Moheema Tea Estate & Gatoonga packaged tea',
			detail: 'Acquired the 150-year-old Moheema Tea Estate in January 2024 and launched single-origin packaged retail tea under the Gatoonga brand on 31 March 2024.'
		}
	];
</script>

<SeoHead title="Our story" description="The history of B & A Limited from Barasali Tea Company (1915) and Hemendra Prasad Barooah (1950) to eight Assam tea gardens today." canonical="/about" />

<PageHeader title="Our story" lead="Cultivating and manufacturing black tea on the South Bank of Assam since 1915.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Our story' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container class="space-y-14">
		<Prose>
			<p>B &amp; A Limited is the flagship company of the B&amp;A Group (H P Barooah Group) and is listed on BSE Limited (Scrip Code 508136). The company operates eight tea gardens across Golaghat, Jorhat and Charaideo (Sibsagar) districts in Upper Assam—Barasali, Gatoonga, Kuhum, Mokrung, Salkathoni, Samaguri, Sangsua and Moheema.</p>
			<p>Three operating tea processing centres at Gatoonga, Mokrung and Salkathoni—each verified under Trustea alongside ISO 22000:2018 and FSSAI certification—produce around 5.5 million kilograms of black CTC tea annually from own-estate leaf and bought leaf, with a fourth modern factory taking shape at Sangsua.</p>
			<p>Around 4,000 employees work across the company’s gardens, factories and offices. Every auction invoice is tasted by professional tea tasters in Kolkata, and Gatoonga and Mokrung teas regularly place in the Top 10 all-India auction batting order.</p>
		</Prose>

		<div>
			<h2 class="mb-8 font-serif text-2xl font-medium text-leaf md:text-3xl">Key milestones</h2>
			<Timeline events={milestones} />
		</div>

		<div class="flex flex-wrap gap-3 pt-2">
			<LinkButton href="/about/founder" variant="secondary">Founder’s profile</LinkButton>
			<LinkButton href="/about/former-chairperson" variant="secondary">Former Chairperson</LinkButton>
			<LinkButton href="/about/board" variant="secondary">Board of directors</LinkButton>
			<LinkButton href="/about/committees" variant="secondary">Board committees</LinkButton>
			<LinkButton href="/about/group" variant="secondary">Group companies</LinkButton>
		</div>
	</Container>
</Band>
