<script lang="ts">
	import Icon from './Icon.svelte';

	interface Props {
		id: string;
		label: string;
		placeholder?: string;
		value?: string;
		class?: string;
	}

	let { id, label, placeholder = 'Search…', value = $bindable(''), class: className = '' }: Props = $props();
</script>

<div class="w-full {className}">
	<label for={id} class="mb-1.5 block text-sm font-medium text-leaf">{label}</label>
	<div class="relative">
		<span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-silt">
			<Icon name="search" class="h-4 w-4" />
		</span>
		<input {id} type="search" bind:value {placeholder} class="w-full rounded-sm border border-rule bg-paper py-2.5 pr-3 pl-9 text-base text-ink placeholder:text-silt focus:border-liquor" />
	</div>
</div>
