<script lang="ts">
	import { page } from '$app/state';
	import { primaryNav, utilityLinks } from '#lib/data/navigation';

	interface Props {
		open: boolean;
		onClose: () => void;
	}

	let { open, onClose }: Props = $props();

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && open) {
			onClose();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
	<div id="mobile-primary-menu" class="border-t border-rule bg-paper lg:hidden">
		<nav aria-label="Mobile primary" class="mx-auto max-w-[72rem] px-4 py-5 sm:px-6">
			<ul class="space-y-4">
				{#each primaryNav as item (item.href)}
					<li>
						<a href={item.href} onclick={onClose} aria-current={page.url.pathname === item.href ? 'page' : undefined} class="block font-serif text-lg font-medium text-leaf">
							{item.label}
						</a>
						{#if item.children?.length}
							<ul class="mt-2 space-y-1.5 border-l border-rule pl-4">
								{#each item.children as child (child.href)}
									<li>
										<a href={child.href} onclick={onClose} aria-current={page.url.pathname === child.href ? 'page' : undefined} class="block py-1 text-sm {page.url.pathname === child.href ? 'font-semibold text-liquor' : 'text-silt hover:text-ink'}">
											{child.label}
										</a>
									</li>
								{/each}
							</ul>
						{/if}
					</li>
				{/each}
			</ul>
			<div class="mt-6 border-t border-rule pt-4">
				<p class="mb-2 text-xs font-medium text-silt">Quick links</p>
				<ul class="flex flex-wrap gap-4">
					{#each utilityLinks as link (link.href)}
						<li>
							<a href={link.href} onclick={onClose} class="text-sm font-medium text-liquor underline-offset-4 hover:underline">
								{link.label}
							</a>
						</li>
					{/each}
				</ul>
			</div>
		</nav>
	</div>
{/if}
