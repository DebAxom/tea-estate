<script lang="ts">
	import { Accordion, AccordionItem } from '#lib/components/ui';
	import { groupBySubGroup } from '#lib/utils/documents';
	import type { CompanyDocument } from '#lib/types/document';
	import DocumentRow from './DocumentRow.svelte';

	interface Props {
		id?: string;
		title: string;
		description?: string;
		documents: CompanyDocument[];
		collapsibleSubGroups?: boolean;
		defaultOpenCount?: number;
	}

	let { id, title, description, documents, collapsibleSubGroups = true, defaultOpenCount = 12 }: Props = $props();

	const groups = $derived(groupBySubGroup(documents));
</script>

<section {id} class="scroll-mt-24 space-y-4">
	<div>
		<h2 class="font-serif text-2xl font-medium text-leaf">{title}</h2>
		{#if description}
			<p class="mt-1 text-sm text-silt">{description}</p>
		{/if}
	</div>

	{#if collapsibleSubGroups}
		<Accordion>
			{#each groups as group (group.name)}
				<AccordionItem title={group.name} meta={`${group.items.length} ${group.items.length === 1 ? 'document' : 'documents'}`} open={group.items.length <= defaultOpenCount}>
					<ul class="divide-y divide-rule rounded-sm border border-rule">
						{#each group.items as doc (doc.id)}
							<DocumentRow {doc} />
						{/each}
					</ul>
				</AccordionItem>
			{/each}
		</Accordion>
	{:else}
		<div class="space-y-6">
			{#each groups as group (group.name)}
				<div>
					<h3 class="mb-2.5 font-serif text-lg font-medium text-leaf">
						{group.name}
						<span class="ml-2 font-sans text-xs font-normal text-silt tabular-nums">({group.items.length})</span>
					</h3>
					<ul class="divide-y divide-rule rounded-sm border border-rule">
						{#each group.items as doc (doc.id)}
							<DocumentRow {doc} />
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	{/if}
</section>
