<script lang="ts">
	import { primaryNav } from '#lib/data/navigation';
	import NavMenuItem from './NavMenuItem.svelte';

	interface Props {
		transparent?: boolean;
	}

	let { transparent = false }: Props = $props();
</script>

<nav aria-label="Primary" class="hidden lg:block">
	<ul class="flex items-center gap-2">
		{#each primaryNav as item (item.href)}
			<NavMenuItem {item} {transparent} />
		{/each}
	</ul>
</nav>
