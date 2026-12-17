<script lang="ts">
	import { Band, Container, StatItem } from '#lib/components/ui';
	import { company } from '#lib/data/company';
</script>

<Band tone="leaf" spacing="compact">
	<Container>
		<h2 class="sr-only">Key company facts</h2>
		<dl class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
			{#each company.verifiedStats as stat (stat.label)}
				<StatItem value={stat.value} label={stat.label} detail={stat.detail} />
			{/each}
		</dl>
	</Container>
</Band>
