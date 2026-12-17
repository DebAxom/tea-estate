<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		class?: string;
		children?: Snippet;
	}

	let { class: className = '', children }: Props = $props();
</script>

<div class="divide-y divide-rule border-y border-rule {className}">
	{@render children?.()}
</div>
