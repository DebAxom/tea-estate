<script lang="ts">
	import type { Snippet } from 'svelte';
	import Container from './Container.svelte';

	interface Props {
		title: string;
		lead?: string;
		mode?: 'garden' | 'ledger';
		breadcrumbs?: Snippet;
		actions?: Snippet;
	}

	let { title, lead, mode = 'garden', breadcrumbs, actions }: Props = $props();
</script>

<header class="border-b border-rule bg-mist {mode === 'ledger' ? 'py-8 md:py-10' : 'py-12 md:py-16'}">
	<Container>
		{#if breadcrumbs}
			<div class="mb-4">{@render breadcrumbs()}</div>
		{/if}
		<div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
			<div class="max-w-[42rem]">
				<h1 class="font-serif text-3xl leading-tight font-medium text-leaf md:text-4xl">
					{title}
				</h1>
				{#if lead}
					<p class="mt-4 text-lg leading-relaxed text-silt">
						{lead}
					</p>
				{/if}
			</div>
			{#if actions}
				<div class="shrink-0">{@render actions()}</div>
			{/if}
		</div>
	</Container>
</header>
