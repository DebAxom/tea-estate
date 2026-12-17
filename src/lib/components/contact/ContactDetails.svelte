<script lang="ts">
	import { company } from '#lib/data/company';
	import OfficeBlock from './OfficeBlock.svelte';
</script>

<div class="grid gap-6 md:grid-cols-2">
	{#each company.offices as office (office.label)}
		<OfficeBlock {office} />
	{/each}
</div>
