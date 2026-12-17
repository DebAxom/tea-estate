<script lang="ts">
	import { page } from '$app/state';
	import { Container, Icon } from '#lib/components/ui';
	import { company } from '#lib/data/company';
	import UtilityBar from './UtilityBar.svelte';
	import PrimaryNav from './PrimaryNav.svelte';
	import MobileMenu from './MobileMenu.svelte';

	let mobileOpen = $state(false);
	let scrollY = $state(0);

	const isHome = $derived(page.url.pathname === '/' && !page.error);
	const overlayHero = $derived(isHome && scrollY < 24 && !mobileOpen);
</script>

<svelte:window bind:scrollY />

<header class="{isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0'} z-40 border-b transition-colors duration-200 {overlayHero ? 'border-transparent bg-transparent' : 'border-rule bg-paper'}">
	<Container class="flex items-center justify-between gap-4 py-2.5 sm:py-3.5">
		<a href="/" class="flex shrink-0 flex-col text-left no-underline">
			<span class="font-serif text-xl font-semibold tracking-tight transition-colors sm:text-2xl {overlayHero ? 'text-paper' : 'text-leaf'}">
				{company.name}
			</span>
			<span class="text-xs transition-colors {overlayHero ? 'text-paper/85' : 'text-silt'}">
				Assam tea producers since {company.foundedYear}
			</span>
		</a>

		<div class="flex items-center gap-3 lg:gap-4">
			<PrimaryNav transparent={overlayHero} />
			<div class="hidden h-5 w-px transition-colors lg:block {overlayHero ? 'bg-paper/25' : 'bg-rule'}" aria-hidden="true"></div>
			<UtilityBar transparent={overlayHero} />

			<button type="button" aria-expanded={mobileOpen} aria-controls="mobile-primary-menu" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} onclick={() => (mobileOpen = !mobileOpen)} class="inline-flex cursor-pointer items-center justify-center rounded-sm border p-2 transition-colors lg:hidden {overlayHero ? 'border-paper/45 text-paper hover:border-paper hover:bg-paper/10' : 'border-rule text-leaf'}">
				<Icon name={mobileOpen ? 'close' : 'menu'} class="h-5 w-5" />
			</button>
		</div>
	</Container>
	<MobileMenu open={mobileOpen} onClose={() => (mobileOpen = false)} />
</header>
