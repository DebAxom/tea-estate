<script lang="ts">
	import type { TeaRecipe } from '#lib/data/recipes';

	interface Props {
		recipe: TeaRecipe;
	}

	let { recipe }: Props = $props();
</script>

<article id={recipe.slug} class="scroll-mt-28 rounded-sm border border-rule bg-paper p-6 md:p-8">
	<div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-4">
		<div>
			<p class="text-xs font-medium text-silt">{recipe.category}</p>
			<h2 class="mt-1 font-serif text-2xl font-medium text-leaf">{recipe.title}</h2>
		</div>
		<p class="text-sm text-silt">
			{recipe.prepTime} · Serves {recipe.servings}
		</p>
	</div>

	<p class="mt-4 text-base leading-relaxed text-ink">{recipe.summary}</p>

	<div class="mt-6 grid gap-8 md:grid-cols-12">
		<div class="md:col-span-5">
			<h3 class="font-serif text-lg font-medium text-leaf">Ingredients</h3>
			<ul class="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink">
				{#each recipe.ingredients as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
		</div>
		<div class="md:col-span-7">
			<h3 class="font-serif text-lg font-medium text-leaf">Method</h3>
			<ol class="mt-3 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-ink">
				{#each recipe.steps as step (step)}
					<li>{step}</li>
				{/each}
			</ol>
			{#if recipe.brewNote}
				<p class="mt-4 text-xs text-silt">{recipe.brewNote}</p>
			{/if}
		</div>
	</div>
</article>
