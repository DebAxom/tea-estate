<script lang="ts">
	import { page } from '$app/state';
	import { Icon } from '#lib/components/ui';
	import { utilityLinks } from '#lib/data/navigation';

	const investorLink = utilityLinks[0];
	const searchLink = utilityLinks[2];
	const investorsActive = $derived(page.url.pathname.startsWith('/investors') || page.url.pathname.startsWith('/policies'));
</script>

<nav aria-label="Utility" class="flex items-center gap-2">
	{#if searchLink}
		<a href={searchLink.href} aria-label={searchLink.label} title={searchLink.label} class="hidden rounded-sm border border-rule p-2 text-silt transition-colors hover:border-leaf hover:text-leaf sm:inline-flex">
			<Icon name="search" class="h-4 w-4" />
		</a>
	{/if}
	{#if investorLink}
		<a href={investorLink.href} aria-current={investorsActive ? 'page' : undefined} class="inline-flex items-center rounded-sm border px-3 py-1.5 text-sm font-medium transition-colors {investorsActive ? 'border-leaf bg-leaf text-paper' : 'border-leaf text-leaf hover:bg-leaf hover:text-paper'}">
			{investorLink.label}
		</a>
	{/if}
</nav>
