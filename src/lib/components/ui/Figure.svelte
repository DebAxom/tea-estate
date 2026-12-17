<script lang="ts">
	interface Props {
		src?: string;
		alt: string;
		caption?: string;
		photoTodo: string;
		tone?: 'leaf' | 'cup';
		aspect?: 'video' | 'square' | 'portrait' | 'wide' | 'auto';
		class?: string;
	}

	let { src, alt, caption, photoTodo, tone = 'leaf', aspect = 'video', class: className = '' }: Props = $props();

	const aspectClasses: Record<NonNullable<Props['aspect']>, string> = {
		video: 'aspect-[16/10]',
		square: 'aspect-square',
		portrait: 'aspect-[4/5]',
		wide: 'aspect-[21/9]',
		auto: ''
	};
</script>

<figure class={className}>
	{#if src}
		<img {src} {alt} loading="lazy" class="w-full object-cover {aspectClasses[aspect]}" />
	{:else}
		<!-- TODO: photo: {photoTodo} -->
		<div role="img" aria-label={alt} class="flex w-full items-end p-6 {aspectClasses[aspect]} {tone === 'cup' ? 'bg-cup text-paper' : 'bg-leaf text-paper'}">
			<p class="max-w-sm font-sans text-sm leading-relaxed text-paper/85">
				{alt}
			</p>
		</div>
	{/if}
	{#if caption}
		<figcaption class="mt-2.5 text-sm text-silt">{caption}</figcaption>
	{/if}
</figure>
