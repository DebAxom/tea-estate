<script lang="ts">
	import type { ProcessStage } from '#lib/data/process';

	interface Props {
		stage: ProcessStage;
		detailed?: boolean;
	}

	let { stage, detailed = false }: Props = $props();
</script>

<li class="flex flex-col rounded-sm border border-rule bg-paper p-5">
	<div class="flex items-baseline justify-between gap-2">
		<span class="font-serif text-2xl font-medium text-liquor tabular-nums">
			{String(stage.step).padStart(2, '0')}
		</span>
		{#if stage.duration}
			<span class="text-xs font-medium text-silt">{stage.duration}</span>
		{/if}
	</div>
	<h3 class="mt-3 font-serif text-lg font-medium text-leaf">{stage.title}</h3>
	<p class="mt-2 text-sm leading-relaxed text-ink">
		{detailed ? stage.detail : stage.summary}
	</p>
</li>
