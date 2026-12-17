<script lang="ts">
	const steps = [
		{
			title: 'Warm the pot or cup',
			body: 'Rinse your teapot or cup with hot water and pour it away so the vessel holds heat while the leaves infuse.'
		},
		{
			title: 'Start with fresh cold water',
			body: 'Draw fresh cold water (filtered if your tap water is hard) and bring it to a rolling boil. Avoid re-boiling, which drives off dissolved oxygen and flattens the taste.'
		},
		{
			title: 'Measure one teaspoon per cup',
			body: 'Use roughly one teaspoon (2.5 g) of Assam CTC per 250 ml cup, adjusting slightly upward for milk tea or iced tea.'
		},
		{
			title: 'Steep 3 to 5 minutes',
			body: 'Pour boiling water directly over the granules, cover, and steep for 3 minutes for a bright hot cup or 4–5 minutes for milk tea or iced tea.'
		}
	];
</script>

<ol class="space-y-5">
	{#each steps as step, index (step.title)}
		<li class="rounded-sm border border-rule bg-paper p-5">
			<h3 class="font-serif text-lg font-medium text-leaf">
				{index + 1}. {step.title}
			</h3>
			<p class="mt-2 text-base leading-relaxed text-ink">{step.body}</p>
		</li>
	{/each}
</ol>
