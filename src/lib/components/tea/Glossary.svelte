<script lang="ts">
	import { teaGlossary } from '#lib/data/process';
</script>

<dl class="grid gap-6 md:grid-cols-2">
	{#each teaGlossary as entry (entry.term)}
		<div class="rounded-sm border border-rule bg-paper p-5">
			<dt class="font-serif text-lg font-medium text-leaf">{entry.term}</dt>
			<dd class="mt-2 text-sm leading-relaxed text-ink">{entry.definition}</dd>
		</div>
	{/each}
</dl>
