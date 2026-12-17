<script lang="ts">
	interface Office {
		label: string;
		addressLines: string[];
		email: string;
		phones: string[];
		fax?: string;
	}

	interface Props {
		office: Office;
	}

	let { office }: Props = $props();
</script>

<div class="rounded-sm border border-rule bg-paper p-6">
	<h2 class="font-serif text-xl font-medium text-leaf">{office.label}</h2>
	<address class="mt-3 text-sm leading-relaxed text-ink not-italic">
		{#each office.addressLines as line (line)}
			<p>{line}</p>
		{/each}
	</address>
	<dl class="mt-4 space-y-1.5 border-t border-rule pt-4 text-sm">
		{#if office.phones.length}
			<div class="flex gap-2">
				<dt class="text-silt">Phone:</dt>
				<dd class="tabular-nums">{office.phones.join(', ')}</dd>
			</div>
		{/if}
		{#if office.fax}
			<div class="flex gap-2">
				<dt class="text-silt">Fax:</dt>
				<dd class="tabular-nums">{office.fax}</dd>
			</div>
		{/if}
		<div class="flex gap-2">
			<dt class="text-silt">Email:</dt>
			<dd>
				<a href="mailto:{office.email}" class="font-medium text-liquor hover:underline">{office.email}</a>
			</dd>
		</div>
	</dl>
</div>
