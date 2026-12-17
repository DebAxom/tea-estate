<script lang="ts">
	import type { FooterGroup } from '#lib/types/navigation';

	interface Props {
		group: FooterGroup;
	}

	let { group }: Props = $props();
</script>

<div>
	<h2 class="font-serif text-base font-medium text-paper">{group.title}</h2>
	<ul class="mt-3 space-y-2">
		{#each group.links as link (link.href)}
			<li>
				<a href={link.href} class="text-sm text-paper/80 underline-offset-4 hover:text-paper hover:underline">
					{link.label}
				</a>
			</li>
		{/each}
	</ul>
</div>
