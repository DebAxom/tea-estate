<script lang="ts">
	interface Props {
		value: string;
		label: string;
		detail?: string;
	}

	let { value, label, detail }: Props = $props();
</script>

<div class="border-t border-paper/20 pt-4">
	<dt class="font-sans text-sm text-paper/80">{label}</dt>
	<dd class="mt-1 font-serif text-3xl font-medium tracking-tight text-paper md:text-4xl">{value}</dd>
	{#if detail}
		<p class="mt-2 text-sm leading-relaxed text-paper/75">{detail}</p>
	{/if}
</div>
