<script lang="ts">
	import { Container, Icon } from '#lib/components/ui';
	import { company } from '#lib/data/company';
	import UtilityBar from './UtilityBar.svelte';
	import PrimaryNav from './PrimaryNav.svelte';
	import MobileMenu from './MobileMenu.svelte';

	let mobileOpen = $state(false);
</script>

<header class="sticky top-0 z-40 border-b border-rule bg-paper">
	<Container class="flex items-center justify-between gap-4 py-3.5">
		<a href="/" class="flex shrink-0 flex-col text-left no-underline">
			<span class="font-serif text-xl font-semibold tracking-tight text-leaf sm:text-2xl">
				{company.name}
			</span>
			<span class="text-xs text-silt">
				Assam tea producers since {company.foundedYear}
			</span>
		</a>

		<div class="flex items-center gap-3 lg:gap-4">
			<PrimaryNav />
			<div class="hidden h-5 w-px bg-rule lg:block" aria-hidden="true"></div>
			<UtilityBar />

			<button type="button" aria-expanded={mobileOpen} aria-controls="mobile-primary-menu" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} onclick={() => (mobileOpen = !mobileOpen)} class="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-rule px-3 py-1.5 text-sm font-medium text-leaf lg:hidden">
				<Icon name={mobileOpen ? 'close' : 'menu'} class="h-4 w-4" />
				<span>{mobileOpen ? 'Close' : 'Menu'}</span>
			</button>
		</div>
	</Container>
	<MobileMenu open={mobileOpen} onClose={() => (mobileOpen = false)} />
</header>
