<script lang="ts">
	import { Band, Container } from '#lib/components/ui';
	import { RecipeCard } from '#lib/components/tea';
	import { recipes } from '#lib/data/recipes';

	const featuredRecipes = recipes.slice(0, 3);
</script>

<Band tone="mist">
	<Container>
		<div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
			<div class="max-w-2xl">
				<h2 class="font-serif text-3xl font-medium text-leaf md:text-4xl">Ways to serve it</h2>
				<p class="mt-3 text-lg text-silt">From a brisk morning pot to mint-and-lemon iced tea and spiced afternoon brews.</p>
			</div>
			<a href="/tea/recipes" class="text-sm font-medium text-liquor underline-offset-4 hover:underline"> All recipes </a>
		</div>

		<div class="mt-10 grid gap-6 md:grid-cols-3">
			{#each featuredRecipes as recipe (recipe.slug)}
				<RecipeCard {recipe} />
			{/each}
		</div>
	</Container>
</Band>
