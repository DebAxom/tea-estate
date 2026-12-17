<script lang="ts">
	import { page } from '$app/state';
	import { Icon } from '#lib/components/ui';
	import type { NavItem } from '#lib/types/navigation';

	interface Props {
		item: NavItem;
		transparent?: boolean;
	}

	let { item, transparent = false }: Props = $props();
	let open = $state(false);
	let containerEl: HTMLLIElement | undefined = $state();

	const menuId = $derived(`nav-menu-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`);
	const isActive = $derived(page.url.pathname === item.href || (item.href !== '/' && page.url.pathname.startsWith(`${item.href}/`)) || (item.children?.some((child) => page.url.pathname === child.href) ?? false));
	const linkClass = $derived(transparent ? (isActive ? 'text-paper underline underline-offset-4' : 'text-paper/90 hover:text-paper') : isActive ? 'text-liquor' : 'text-ink hover:text-liquor');

	function handleWindowKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && open) {
			open = false;
		}
	}

	function handleWindowClick(event: MouseEvent) {
		if (open && containerEl && !containerEl.contains(event.target as Node)) {
			open = false;
		}
	}
</script>

<svelte:window onkeydown={handleWindowKeydown} onclick={handleWindowClick} />

<li bind:this={containerEl} class="relative">
	{#if item.children?.length}
		<div class="flex items-center gap-0.5">
			<a href={item.href} aria-current={isActive ? 'page' : undefined} class="rounded-sm px-2.5 py-1.5 text-sm font-medium transition-colors {linkClass}">
				{item.label}
			</a>
			<button type="button" aria-expanded={open} aria-controls={menuId} aria-label={`Toggle ${item.label} submenu`} onclick={() => (open = !open)} class="cursor-pointer rounded-sm p-1 transition-colors {transparent ? 'text-paper/80 hover:text-paper' : 'text-silt hover:text-liquor'}">
				<Icon name="chevron-down" class="h-4 w-4 transition-transform {open ? 'rotate-180' : ''}" />
			</button>
		</div>
		{#if open}
			<ul id={menuId} class="absolute top-full left-0 z-30 mt-2 w-64 rounded-sm border border-rule bg-paper py-2 shadow-sm">
				{#each item.children as child (child.href)}
					<li>
						<a href={child.href} onclick={() => (open = false)} aria-current={page.url.pathname === child.href ? 'page' : undefined} class="block px-4 py-2 text-sm {page.url.pathname === child.href ? 'bg-mist font-medium text-liquor' : 'text-ink hover:bg-mist/70 hover:text-liquor'}">
							{child.label}
						</a>
					</li>
				{/each}
			</ul>
		{/if}
	{:else}
		<a href={item.href} aria-current={isActive ? 'page' : undefined} class="rounded-sm px-2.5 py-1.5 text-sm font-medium transition-colors {linkClass}">
			{item.label}
		</a>
	{/if}
</li>
