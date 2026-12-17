<script lang="ts">
	interface Crumb {
		label: string;
		href?: string;
	}

	interface Props {
		items: Crumb[];
	}

	let { items }: Props = $props();
</script>

<nav aria-label="Breadcrumb">
	<ol class="flex flex-wrap items-center gap-2 text-sm text-silt">
		{#each items as item, index (`${item.label}-${index}`)}
			{#if index > 0}
				<li aria-hidden="true" class="text-rule">/</li>
			{/if}
			<li>
				{#if item.href && index < items.length - 1}
					<a href={item.href} class="hover:text-liquor hover:underline">{item.label}</a>
				{:else}
					<span aria-current="page" class="font-medium text-ink">{item.label}</span>
				{/if}
			</li>
		{/each}
	</ol>
</nav>
