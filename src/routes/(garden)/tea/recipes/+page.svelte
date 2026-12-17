<script lang="ts">
	import { Breadcrumbs } from '#lib/components/layout';
	import { SeoHead } from '#lib/components/seo';
	import { RecipeDetail } from '#lib/components/tea';
	import { Band, Container, PageHeader } from '#lib/components/ui';
	import { recipes } from '#lib/data/recipes';

	const recipesJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		itemListElement: recipes.map((recipe, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			item: {
				'@type': 'Recipe',
				name: recipe.title,
				description: recipe.summary,
				recipeIngredient: recipe.ingredients,
				recipeInstructions: recipe.steps.map((step) => ({
					'@type': 'HowToStep',
					text: step
				}))
			}
		}))
	};
</script>

<SeoHead title="Tea recipes" description="Classic hot Assam tea, fresh lemon tea, mint iced tea and hot spiced afternoon tea recipes." canonical="/tea/recipes" jsonLd={recipesJsonLd} />

<PageHeader title="Tea recipes" lead="Four straightforward ways to prepare Assam black tea—hot, with lemon, over ice or gently spiced.">
	{#snippet breadcrumbs()}
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Tea & wellness', href: '/tea' }, { label: 'Recipes' }]} />
	{/snippet}
</PageHeader>

<Band tone="mist">
	<Container class="space-y-8">
		{#each recipes as recipe (recipe.slug)}
			<RecipeDetail {recipe} />
		{/each}
	</Container>
</Band>
