<script lang="ts">
	import type { Director } from '#lib/types/person';

	interface Props {
		director: Director;
	}

	let { director }: Props = $props();

	const classification = $derived(director.independent ? 'Independent Non-Executive Director' : director.executive ? 'Executive Director' : 'Non-Executive Director');
</script>

<article class="flex h-full flex-col rounded-sm border border-rule bg-paper p-6">
	<div class="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
		<span class="rounded-sm bg-mist px-2.5 py-1 text-xs font-medium text-leaf">
			{classification}
		</span>
		{#if director.joinedYear}
			<span class="text-xs text-silt tabular-nums">Joined {director.joinedYear}</span>
		{/if}
	</div>

	<h2 class="mt-4 font-serif text-xl font-medium text-leaf">{director.name}</h2>
	<p class="mt-0.5 text-sm font-medium text-liquor">{director.role}</p>

	<p class="mt-3 flex-1 text-sm leading-relaxed text-ink">{director.bio}</p>

	{#if director.otherDirectorships?.length}
		<div class="mt-4 border-t border-rule pt-3">
			<p class="text-xs font-medium text-silt">Other directorships</p>
			<ul class="mt-1.5 list-disc space-y-1 pl-4 text-xs text-ink">
				{#each director.otherDirectorships as board (board)}
					<li>{board}</li>
				{/each}
			</ul>
		</div>
	{/if}
</article>
