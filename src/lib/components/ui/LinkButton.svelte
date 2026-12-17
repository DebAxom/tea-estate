<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	interface Props extends HTMLAnchorAttributes {
		href: string;
		variant?: 'primary' | 'secondary' | 'ghost-light';
		size?: 'sm' | 'md';
		children?: Snippet;
	}

	let { href, variant = 'primary', size = 'md', class: className = '', children, ...rest }: Props = $props();

	const variantClasses: Record<NonNullable<Props['variant']>, string> = {
		primary: 'bg-liquor text-paper hover:opacity-90 border border-liquor',
		secondary: 'bg-paper text-leaf border border-rule hover:border-leaf',
		'ghost-light': 'bg-transparent text-paper border border-paper/60 hover:border-paper hover:bg-paper/10'
	};

	const sizeClasses: Record<NonNullable<Props['size']>, string> = {
		sm: 'px-3.5 py-2 text-sm',
		md: 'px-5 py-2.5 text-base'
	};
</script>

<a {href} class="inline-flex items-center justify-center gap-2 rounded-sm font-sans font-medium no-underline transition-opacity {variantClasses[variant]} {sizeClasses[size]} {className}" {...rest}>
	{@render children?.()}
</a>
