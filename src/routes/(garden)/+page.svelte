<script lang="ts">
	import { BrewGuide, CommunityBand, FeaturedTeas, FindYourCup, GardenToCup, GardensPreview, GroupCompaniesBand, HomeHero, InvestorsBand, NewsPreview, RecipesPreview, StatsStrip, WhereToBuy } from '#lib/components/home';
	import { SeoHead } from '#lib/components/seo';
	import { company } from '#lib/data/company';

	const organizationJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: company.name,
		url: company.website,
		foundingDate: String(company.foundedYear),
		address: {
			'@type': 'PostalAddress',
			streetAddress: 'Gariahabi Grant, Charingia',
			addressLocality: 'Jorhat',
			postalCode: '785006',
			addressRegion: 'Assam',
			addressCountry: 'IN'
		},
		identifier: `BSE:${company.bseScripCode}`
	};
</script>

<SeoHead title={company.name} description="Assam black CTC tea from B & A Limited's eight gardens in Golaghat, Jorhat and Sibsagar since 1915. Explore our teas, estates, brewing guide and investor disclosures." canonical="/" jsonLd={organizationJsonLd} />

<HomeHero />
<FindYourCup />
<FeaturedTeas />
<GardenToCup />
<StatsStrip />
<GardensPreview />
<BrewGuide />
<RecipesPreview />
<CommunityBand />
<NewsPreview />
<WhereToBuy />
<GroupCompaniesBand />
<InvestorsBand />
