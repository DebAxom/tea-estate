<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		class?: string;
		children?: Snippet;
	}

	let { class: className = '', children }: Props = $props();
</script>

<div class="max-w-[42rem] space-y-5 font-sans text-lg leading-relaxed text-ink [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-leaf [&_h3]:mt-7 [&_h3]:font-serif [&_h3]:text-xl [&_h3]:font-medium [&_h3]:text-leaf [&_li]:leading-relaxed [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 {className}">
	{@render children?.()}
</div>
