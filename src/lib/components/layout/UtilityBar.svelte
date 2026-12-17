<script lang="ts">
	import { page } from '$app/state';
	import { Icon } from '#lib/components/ui';
	import { utilityLinks } from '#lib/data/navigation';

	interface Props {
		transparent?: boolean;
	}

	let { transparent = false }: Props = $props();

	const investorLink = utilityLinks[0];
	const searchLink = utilityLinks[2];
	const investorsActive = $derived(page.url.pathname.startsWith('/investors') || page.url.pathname.startsWith('/policies'));
</script>

<nav aria-label="Utility" class="hidden items-center gap-2 md:flex">
	{#if searchLink}
		<a href={searchLink.href} aria-label={searchLink.label} title={searchLink.label} class="inline-flex rounded-sm border p-2 transition-colors {transparent ? 'border-paper/40 text-paper/90 hover:border-paper hover:bg-paper/10 hover:text-paper' : 'border-rule text-silt hover:border-leaf hover:text-leaf'}">
			<Icon name="search" class="h-4 w-4" />
		</a>
	{/if}
	{#if investorLink}
		<a href={investorLink.href} aria-current={investorsActive ? 'page' : undefined} class="inline-flex items-center rounded-sm border px-3 py-1.5 text-sm font-medium transition-colors {transparent ? 'border-paper/55 text-paper hover:border-paper hover:bg-paper hover:text-leaf' : investorsActive ? 'border-leaf bg-leaf text-paper' : 'border-leaf text-leaf hover:bg-leaf hover:text-paper'}">
			{investorLink.label}
		</a>
	{/if}
</nav>
