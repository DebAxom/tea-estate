<script lang="ts">
	import { Icon } from '#lib/components/ui';
	import { formatBytes, formatDate } from '#lib/utils/format';
	import type { CompanyDocument } from '#lib/types/document';

	interface Props {
		doc: CompanyDocument;
		showSubGroup?: boolean;
	}

	let { doc, showSubGroup = false }: Props = $props();

	const sizeLabel = $derived(formatBytes(doc.sizeBytes));
	const dateLabel = $derived(formatDate(doc.lastModified));
	const typeAndSize = $derived(sizeLabel ? `PDF, ${sizeLabel}` : 'PDF');
</script>

<li class="flex flex-col gap-2 bg-paper px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
	<div class="min-w-0 flex-1">
		<a href={doc.href} target="_blank" rel="noopener" class="group inline-flex items-start gap-2 font-sans text-sm font-medium text-ink underline-offset-4 hover:text-liquor hover:underline sm:text-base">
			<Icon name="file-pdf" class="mt-0.5 h-4 w-4 text-liquor" />
			<span>{doc.title}</span>
			<span class="sr-only">({typeAndSize}, opens in new tab)</span>
		</a>
		{#if showSubGroup && doc.subGroup}
			<p class="mt-0.5 pl-6 text-xs text-silt">{doc.subGroup}</p>
		{/if}
	</div>

	<div class="flex shrink-0 flex-wrap items-center gap-3 pl-6 text-xs text-silt tabular-nums sm:pl-0">
		{#if doc.financialYear}
			<span class="rounded-sm bg-mist px-2 py-0.5 font-medium text-leaf">{doc.financialYear}</span>
		{/if}
		{#if dateLabel}
			<span>{dateLabel}</span>
		{/if}
		<span aria-hidden="true" class="font-medium text-silt">{typeAndSize}</span>
		<Icon name="external" class="h-3.5 w-3.5 text-silt" />
	</div>
</li>
