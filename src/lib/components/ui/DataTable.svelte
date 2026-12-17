<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		caption: string;
		stickyHeader?: boolean;
		scrollHint?: boolean;
		class?: string;
		head?: Snippet;
		body?: Snippet;
		foot?: Snippet;
	}

	let { caption, stickyHeader = false, scrollHint = true, class: className = '', head, body, foot }: Props = $props();
</script>

<div class="w-full {className}">
	{#if scrollHint}
		<p class="mb-2 text-xs text-silt md:hidden">Scroll horizontally to view all columns.</p>
	{/if}
	<div class="overflow-x-auto rounded-sm border border-rule bg-paper">
		<table class="w-full border-collapse text-left text-sm tabular-nums">
			<caption class="sr-only">{caption}</caption>
			{#if head}
				<thead class="{stickyHeader ? 'sticky top-0 z-10' : ''} border-b border-rule bg-mist text-xs font-semibold text-leaf">
					{@render head()}
				</thead>
			{/if}
			{#if body}
				<tbody class="divide-y divide-rule text-ink">
					{@render body()}
				</tbody>
			{/if}
			{#if foot}
				<tfoot class="border-t-2 border-rule bg-mist/60 font-semibold text-leaf">
					{@render foot()}
				</tfoot>
			{/if}
		</table>
	</div>
</div>
