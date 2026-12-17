<script lang="ts">
	import { Icon } from '#lib/components/ui';
	import type { FooterGroup } from '#lib/types/navigation';

	interface Props {
		group: FooterGroup;
	}

	let { group }: Props = $props();
	let open = $state(false);
	const listId = $derived(`footer-group-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`);
</script>

<div class="py-3 md:py-0">
	<h2 class="font-serif text-base font-medium text-paper">
		<button type="button" aria-expanded={open} aria-controls={listId} onclick={() => (open = !open)} class="flex w-full cursor-pointer items-center justify-between gap-2 text-left md:hidden">
			<span>{group.title}</span>
			<Icon name="chevron-down" class="h-4 w-4 text-paper/75 transition-transform {open ? 'rotate-180' : ''}" />
		</button>
		<span class="hidden md:block">{group.title}</span>
	</h2>
	<ul id={listId} class="{open ? 'mt-3 block' : 'hidden'} space-y-2 md:mt-3 md:block">
		{#each group.links as link (link.href)}
			<li>
				<a href={link.href} class="text-sm text-paper/80 underline-offset-4 hover:text-paper hover:underline">
					{link.label}
				</a>
			</li>
		{/each}
	</ul>
</div>
