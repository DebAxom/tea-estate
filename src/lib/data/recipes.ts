export interface TeaRecipe {
	slug: string;
	title: string;
	category: 'Classic' | 'Iced' | 'Spiced';
	prepTime: string;
	servings: string;
	summary: string;
	ingredients: string[];
	steps: string[];
	brewNote?: string;
}

export const recipes: TeaRecipe[] = [
	{
		slug: 'classic-hot-assam',
		title: 'Classic Hot Assam Tea',
		category: 'Classic',
		prepTime: '5 minutes',
		servings: '1–2 cups',
		summary: 'Warm the pot, bring fresh cold water to a rolling boil, and steep for three minutes for a brisk, balanced cup.',
		ingredients: ['1 teaspoonful of Assam CTC tea leaf per cup', '250 ml fresh cold water per cup', 'Milk and sugar to taste (optional)'],
		steps: ['Warm the teapot or cup by rinsing it with hot water and discarding the rinse.', 'Bring fresh cold water to a rolling boil—avoid over-boiling so oxygen stays in the water.', 'Add one teaspoonful of tea leaf per cup, pour in the boiling water, cover and steep for 3 minutes.', 'Strain into a cup and enjoy black or with milk and sugar to taste.'],
		brewNote: 'Allow slightly longer if using larger-leaf grades.'
	},
	{
		slug: 'fresh-lemon-tea',
		title: 'Piping Hot Lemon Tea',
		category: 'Classic',
		prepTime: '5 minutes',
		servings: '1 cup',
		summary: 'Clear, bright Assam liquor lifted with fresh lemon juice—served without milk.',
		ingredients: ['1 teaspoonful of Assam black tea', '250 ml freshly boiled water', 'A few drops of fresh lemon juice', 'Sugar to taste (optional)'],
		steps: ['Brew a fresh cup of black Assam tea for 3 minutes and strain into a warm cup.', 'Add a few drops of fresh lemon juice (never combine lemon with milk) and sugar to taste.', 'Stir gently and serve piping hot.']
	},
	{
		slug: 'assam-iced-tea',
		title: 'Garden Iced Tea with Mint & Lemon',
		category: 'Iced',
		prepTime: '10 minutes',
		servings: '1 tall glass',
		summary: 'A stronger five-minute steep poured straight over ice so the Assam character stays crisp as it chills.',
		ingredients: ['1 heaped teaspoonful of Assam CTC tea per person', '250 ml freshly boiled water', 'Ice cubes to fill three-quarters of a tall glass', 'Sugar syrup and sliced lemon to taste', '1 sprig of fresh mint'],
		steps: ['Bring fresh cold water to a boil and pour over the tea in a warmed teapot.', 'Cover and steep for at least 5 minutes to extract a strong, clean liquor.', 'Fill three-quarters of a tall glass tumbler with ice cubes and pour the strained tea over the ice.', 'Add sugar syrup and sliced lemon to taste (no milk), garnish with a sprig of mint and chill briefly before serving.']
	},
	{
		slug: 'hot-spiced-afternoon-tea',
		title: 'Hot Spiced Afternoon Tea',
		category: 'Spiced',
		prepTime: '12 minutes',
		servings: '4–6 servings',
		summary: 'Whole cloves, cinnamon and citrus simmered into fragrant Assam black tea for cool afternoons.',
		ingredients: ['4 pints (approx. 2.2 litres) fresh water', '1/2 level teaspoon whole cloves', '1/2 stick cinnamon', '1 oz (approx. 28 g) black tea leaf', '4 oz sugar (adjust to taste)', '1/4 pint orange juice and juice of fresh lemons', 'Cinnamon sticks for serving'],
		steps: ['Add cloves and cinnamon to cold water and bring to a boil.', 'Pour the spiced boiling water onto the tea leaves and steep for 5 minutes.', 'Stir, strain onto the sugar and stir until dissolved, then stir in the citrus juices.', 'Reheat gently over low heat if needed without simmering or boiling, and serve with cinnamon sticks.']
	}
];
