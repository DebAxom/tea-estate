<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		tone?: 'mist' | 'paper' | 'leaf' | 'cup';
		spacing?: 'garden' | 'ledger' | 'compact';
		id?: string;
		class?: string;
		children?: Snippet;
	}

	let { tone = 'mist', spacing = 'garden', id, class: className = '', children }: Props = $props();

	const toneClasses: Record<NonNullable<Props['tone']>, string> = {
		mist: 'bg-mist text-ink',
		paper: 'bg-paper text-ink',
		leaf: 'bg-leaf text-paper',
		cup: 'bg-cup text-paper'
	};

	const spacingClasses: Record<NonNullable<Props['spacing']>, string> = {
		garden: 'py-20 md:py-28',
		ledger: 'py-8 md:py-12',
		compact: 'py-10 md:py-14'
	};
</script>

<section {id} class="{toneClasses[tone]} {spacingClasses[spacing]} {className}">
	{@render children?.()}
</section>
