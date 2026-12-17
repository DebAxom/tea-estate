<script lang="ts">
	import { DataTable } from '#lib/components/ui';
	import type { BoardCommittee } from '#lib/types/person';

	interface Props {
		committees: BoardCommittee[];
		secretary: { name: string; role: string; note: string };
	}

	let { committees, secretary }: Props = $props();
</script>

<div class="space-y-10">
	{#each committees as committee (committee.slug)}
		<section aria-labelledby={committee.slug}>
			<h2 id={committee.slug} class="mb-3 font-serif text-2xl font-medium text-leaf">{committee.name}</h2>
			<DataTable caption={`${committee.name} composition`} scrollHint={false}>
				{#snippet head()}
					<tr>
						<th scope="col" class="px-4 py-3">Member</th>
						<th scope="col" class="px-4 py-3">Board designation</th>
						<th scope="col" class="px-4 py-3">Committee role</th>
					</tr>
				{/snippet}
				{#snippet body()}
					{#each committee.members as member (member.name)}
						<tr>
							<td class="px-4 py-3 font-medium">{member.name}</td>
							<td class="px-4 py-3 text-silt">{member.role}</td>
							<td class="px-4 py-3 font-medium text-leaf">{member.capacity}</td>
						</tr>
					{/each}
				{/snippet}
			</DataTable>
		</section>
	{/each}

	<div class="rounded-sm border border-rule bg-paper p-5">
		<p class="font-serif text-lg font-medium text-leaf">{secretary.name}</p>
		<p class="text-sm text-silt">{secretary.role} — {secretary.note}</p>
	</div>
</div>
