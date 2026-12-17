<script lang="ts">
	import { Figure, Prose } from '#lib/components/ui';

	interface Props {
		name: string;
		role: string;
		years?: string;
		summary: string;
		paragraphs: string[];
		photoTodo: string;
		image?: { src: string; alt: string };
	}

	let { name, role, years, summary, paragraphs, photoTodo, image }: Props = $props();
</script>

<div class="grid gap-10 lg:grid-cols-12">
	<div class="lg:col-span-4">
		<Figure src={image?.src} alt={image?.alt ?? `${name}, ${role}`} {photoTodo} tone="leaf" aspect={image?.src ? 'auto' : 'portrait'} />
		<div class="mt-4 rounded-sm border border-rule bg-paper p-5">
			<p class="font-serif text-lg font-medium text-leaf">{name}</p>
			<p class="mt-1 text-sm text-silt">{role}</p>
			{#if years}
				<p class="mt-1 text-xs font-medium text-silt tabular-nums">{years}</p>
			{/if}
		</div>
	</div>
	<div class="lg:col-span-8">
		<Prose>
			<p class="font-serif text-xl leading-relaxed text-leaf">{summary}</p>
			{#each paragraphs as paragraph (paragraph)}
				<p>{paragraph}</p>
			{/each}
		</Prose>
	</div>
</div>
