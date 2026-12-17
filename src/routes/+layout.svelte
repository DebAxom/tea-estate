<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { SiteFooter, SiteHeader, SkipLink } from '#lib/components/layout';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<SkipLink />
<SiteHeader />

<main id="main" class="flex-1">
	{@render children()}
</main>

<SiteFooter />
