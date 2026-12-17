<script lang="ts">
	import { Figure } from '#lib/components/ui';
	import type { TeaRecipe } from '#lib/data/recipes';

	interface Props {
		recipe: TeaRecipe;
	}

	let { recipe }: Props = $props();
</script>

<article class="flex h-full flex-col rounded-sm border border-rule bg-paper">
	<Figure alt={`${recipe.title} — ${recipe.category} preparation`} photoTodo={`Served glass or cup photograph for ${recipe.title}`} tone="cup" aspect="video" />
	<div class="flex flex-1 flex-col p-6">
		<p class="text-xs font-medium text-silt">{recipe.category} · {recipe.prepTime}</p>
		<h3 class="mt-1.5 font-serif text-xl font-medium text-leaf">
			<a href="/tea/recipes#{recipe.slug}" class="hover:text-liquor hover:underline">{recipe.title}</a>
		</h3>
		<p class="mt-3 flex-1 text-sm leading-relaxed text-ink">{recipe.summary}</p>
		<div class="mt-5 border-t border-rule pt-4">
			<a href="/tea/recipes#{recipe.slug}" class="text-sm font-medium text-liquor underline-offset-4 hover:underline"> View ingredients & method </a>
		</div>
	</div>
</article>
