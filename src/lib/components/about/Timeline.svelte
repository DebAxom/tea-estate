<script lang="ts">
	import type { TimelineEvent } from '#lib/types/person';

	interface Props {
		events: TimelineEvent[];
	}

	let { events }: Props = $props();
</script>

<ol class="space-y-6 border-l-2 border-rule pl-6">
	{#each events as item (`${item.year}-${item.title}`)}
		<li class="relative">
			<span class="absolute top-1.5 -left-[1.9rem] h-3 w-3 rounded-full border-2 border-leaf bg-mist" aria-hidden="true"></span>
			<p class="text-sm font-semibold text-liquor tabular-nums">{item.year}</p>
			<h3 class="mt-1 font-serif text-xl font-medium text-leaf">{item.title}</h3>
			<p class="mt-2 max-w-[42rem] text-base leading-relaxed text-ink">{item.detail}</p>
		</li>
	{/each}
</ol>
