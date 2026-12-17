<script lang="ts">
	import { DataTable, Prose } from '#lib/components/ui';

	const antioxidantRows = [
		{ item: 'Black tea', capacity: '927' },
		{ item: 'Green tea', capacity: '814 ± 30' },
		{ item: 'Spinach', capacity: '129 ± 6' },
		{ item: 'Beets', capacity: '81 ± 25' },
		{ item: 'Leaf lettuce', capacity: '49 ± 7' },
		{ item: 'Cauliflower', capacity: '46 ± 11' },
		{ item: 'Garlic', capacity: '46 ± 9' },
		{ item: 'Onion', capacity: '40 ± 2' },
		{ item: 'Cabbage', capacity: '32 ± 2' },
		{ item: 'Carrot', capacity: '26 ± 8' }
	];
</script>

<div class="space-y-10">
	<Prose>
		<p>
			All true teas—including black Assam CTC and green tea—come from the <em>Camellia sinensis</em> plant. Differences in colour, aroma and liquor come from how the fresh leaf is withered, rolled, oxidised and dried.
		</p>

		<h2>Polyphenols and antioxidants</h2>
		<p>Tea is naturally rich in polyphenols such as catechins and theaflavins. Nutrition research has studied these compounds for their antioxidant activity—helping cells counter everyday oxidative stress alongside a balanced diet and regular physical activity.</p>

		<h2>Caffeine and gentle alertness</h2>
		<p>A cup of black tea offers a moderate natural lift from caffeine paired with tea’s calming compounds, making it an accessible everyday beverage with or without milk.</p>
	</Prose>

	<div class="max-w-[42rem]">
		<h2 class="mb-3 font-serif text-2xl font-medium text-leaf">Antioxidant capacity in laboratory comparison</h2>
		<DataTable caption="Total antioxidant capacity of black and green tea compared with common vegetables (Cao, Sofic & Prior, 1996)">
			{#snippet head()}
				<tr>
					<th scope="col" class="px-4 py-3">Food or beverage</th>
					<th scope="col" class="px-4 py-3 text-right">Antioxidant capacity (ORAC units)</th>
				</tr>
			{/snippet}
			{#snippet body()}
				{#each antioxidantRows as row (row.item)}
					<tr>
						<td class="px-4 py-2.5 font-medium">{row.item}</td>
						<td class="px-4 py-2.5 text-right">{row.capacity}</td>
					</tr>
				{/each}
			{/snippet}
		</DataTable>
		<p class="mt-2.5 text-xs text-silt">
			Source: Cao G., Sofic E., Prior R. L. (1996), “Antioxidant capacity of tea and common vegetables”,
			<em>Journal of Agricultural and Food Chemistry</em>, Vol. 44, No. 11, p. 3427. Informational summary only; not medical advice.
		</p>
	</div>
</div>
