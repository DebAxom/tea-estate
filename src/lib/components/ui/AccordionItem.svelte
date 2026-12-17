<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from './Icon.svelte';

	interface Props {
		title: string;
		meta?: string;
		open?: boolean;
		children?: Snippet;
	}

	let { title, meta, open = false, children }: Props = $props();
</script>

<details {open} class="group py-4">
	<summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-1 text-left font-serif text-lg font-medium text-leaf marker:hidden">
		<span>{title}</span>
		<span class="flex shrink-0 items-center gap-3 font-sans text-sm font-normal text-silt">
			{#if meta}
				<span>{meta}</span>
			{/if}
			<Icon name="chevron-down" class="h-4 w-4 transition-transform group-open:rotate-180" />
		</span>
	</summary>
	<div class="pt-3 pb-2 text-base leading-relaxed text-ink">
		{@render children?.()}
	</div>
</details>
