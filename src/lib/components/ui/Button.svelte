<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	interface Props extends HTMLButtonAttributes {
		variant?: 'primary' | 'secondary' | 'ghost';
		size?: 'sm' | 'md';
		children?: Snippet;
	}

	let { variant = 'primary', size = 'md', class: className = '', type = 'button', children, ...rest }: Props = $props();

	const variantClasses: Record<NonNullable<Props['variant']>, string> = {
		primary: 'bg-liquor text-paper hover:opacity-90 border border-liquor',
		secondary: 'bg-paper text-leaf border border-rule hover:border-leaf',
		ghost: 'bg-transparent text-current border border-current/40 hover:border-current'
	};

	const sizeClasses: Record<NonNullable<Props['size']>, string> = {
		sm: 'px-3.5 py-2 text-sm',
		md: 'px-5 py-2.5 text-base'
	};
</script>

<button {type} class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm font-sans font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-50 {variantClasses[variant]} {sizeClasses[size]} {className}" {...rest}>
	{@render children?.()}
</button>
