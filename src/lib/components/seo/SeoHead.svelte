<script lang="ts">
	import { company } from '#lib/data/company';

	interface Props {
		title: string;
		description: string;
		canonical?: string;
		image?: string;
		jsonLd?: Record<string, unknown>;
	}

	let { title, description, canonical, image, jsonLd }: Props = $props();

	const fullTitle = $derived(title === company.name ? company.name : `${title} | ${company.name}`);
	const canonicalUrl = $derived(canonical ? new URL(canonical, company.website).href : undefined);
	const ldScript = $derived(jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</` + 'script>' : '');
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	{#if canonicalUrl}
		<link rel="canonical" href={canonicalUrl} />
		<meta property="og:url" content={canonicalUrl} />
	{/if}
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	{#if image}
		<meta property="og:image" content={image} />
	{/if}
	{#if ldScript}
		{@html ldScript}
	{/if}
</svelte:head>
