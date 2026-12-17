<script lang="ts">
	import { SearchInput } from '#lib/components/ui';
	import { extractFinancialYears, filterDocuments, sortDocuments } from '#lib/utils/documents';
	import type { CompanyDocument, DocumentCategory } from '#lib/types/document';
	import DocumentRow from './DocumentRow.svelte';

	interface Props {
		documents: CompanyDocument[];
		showCategoryFilter?: boolean;
		initialQuery?: string;
		defaultShowResults?: boolean;
	}

	let { documents, showCategoryFilter = true, initialQuery = '', defaultShowResults = false }: Props = $props();

	let query = $state('');
	let category = $state<DocumentCategory | 'all'>('all');
	let financialYear = $state('all');
	let showAllMatches = $state(false);

	$effect(() => {
		if (initialQuery && !query) {
			query = initialQuery;
		}
	});

	const years = $derived(extractFinancialYears(documents));
	const hasActiveFilter = $derived(Boolean(query.trim()) || category !== 'all' || financialYear !== 'all' || defaultShowResults);

	const matches = $derived(
		sortDocuments(
			filterDocuments(documents, {
				query,
				category,
				financialYear
			})
		)
	);

	const displayedMatches = $derived(showAllMatches || matches.length <= 40 ? matches : matches.slice(0, 40));

	function reset() {
		query = '';
		category = 'all';
		financialYear = 'all';
		showAllMatches = false;
	}
</script>

<div id="document-search" class="scroll-mt-24 rounded-sm border border-rule bg-paper p-5 md:p-6">
	<div class="grid gap-4 md:grid-cols-12 md:items-end">
		<div class={showCategoryFilter ? 'md:col-span-6' : 'md:col-span-8'}>
			<SearchInput id="investor-doc-search" label="Search statutory documents" placeholder="Search by title, filing, MGT-7, AGM, quarter or year…" bind:value={query} />
		</div>

		{#if showCategoryFilter}
			<div class="md:col-span-3">
				<label for="doc-category-filter" class="mb-1.5 block text-sm font-medium text-leaf">Section</label>
				<select id="doc-category-filter" bind:value={category} class="w-full rounded-sm border border-rule bg-paper px-3 py-2.5 text-sm text-ink focus:border-liquor">
					<option value="all">All sections</option>
					<option value="financials">Financials</option>
					<option value="governance">Governance</option>
					<option value="shareholder-services">Shareholder services</option>
					<option value="notices">Notices &amp; announcements</option>
					<option value="policies">Policies &amp; CSR</option>
					<option value="constitutional">MOA &amp; AOA</option>
				</select>
			</div>
		{/if}

		<div class={showCategoryFilter ? 'md:col-span-3' : 'md:col-span-4'}>
			<label for="doc-year-filter" class="mb-1.5 block text-sm font-medium text-leaf">Year</label>
			<select id="doc-year-filter" bind:value={financialYear} class="w-full rounded-sm border border-rule bg-paper px-3 py-2.5 text-sm text-ink focus:border-liquor">
				<option value="all">All years</option>
				{#each years as yr (yr)}
					<option value={yr}>{yr}</option>
				{/each}
			</select>
		</div>
	</div>

	{#if hasActiveFilter}
		<div class="mt-5 border-t border-rule pt-4">
			<div class="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
				<p class="font-medium text-leaf tabular-nums">
					{matches.length}
					{matches.length === 1 ? 'document' : 'documents'} matched
				</p>
				{#if query || category !== 'all' || financialYear !== 'all'}
					<button type="button" onclick={reset} class="cursor-pointer text-sm font-medium text-liquor hover:underline"> Clear filters </button>
				{/if}
			</div>

			{#if matches.length === 0}
				<p class="py-4 text-sm text-silt">No matching PDFs found. Try a broader keyword or clear filters.</p>
			{:else}
				<ul class="divide-y divide-rule rounded-sm border border-rule">
					{#each displayedMatches as doc (doc.id)}
						<DocumentRow {doc} showSubGroup />
					{/each}
				</ul>
				{#if !showAllMatches && matches.length > 40}
					<div class="mt-4">
						<button type="button" onclick={() => (showAllMatches = true)} class="cursor-pointer rounded-sm border border-rule bg-mist px-4 py-2 text-sm font-medium text-leaf hover:border-liquor">
							Show all {matches.length} documents
						</button>
					</div>
				{/if}
			{/if}
		</div>
	{/if}
</div>
