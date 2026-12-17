<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		width?: 'default' | 'reading' | 'wide';
		class?: string;
		children?: Snippet;
	}

	let { width = 'default', class: className = '', children }: Props = $props();

	const widthClasses: Record<NonNullable<Props['width']>, string> = {
		default: 'max-w-[72rem]',
		reading: 'max-w-[42rem]',
		wide: 'max-w-[80rem]'
	};
</script>

<div class="mx-auto w-full px-4 sm:px-6 lg:px-8 {widthClasses[width]} {className}">
	{@render children?.()}
</div>
