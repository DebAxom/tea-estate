<script lang="ts">
	import { company } from '#lib/data/company';

	const { complianceOfficer, grievanceRedressal, registrar, kmpRegulation30 } = company.investorContacts;
</script>

<div class="grid gap-6 md:grid-cols-2">
	<div class="rounded-sm border border-rule bg-paper p-6">
		<h2 class="font-serif text-xl font-medium text-leaf">Company Secretary &amp; Compliance Officer</h2>
		<p class="mt-2 font-medium text-ink">{complianceOfficer.name}</p>
		<p class="text-sm text-silt">{complianceOfficer.role}</p>
		<p class="mt-2 text-sm text-ink">{complianceOfficer.address}</p>
		<dl class="mt-4 space-y-1 border-t border-rule pt-3 text-sm">
			<div class="flex gap-2">
				<dt class="text-silt">Phone:</dt>
				<dd class="tabular-nums">{complianceOfficer.phone}</dd>
			</div>
			<div class="flex gap-2">
				<dt class="text-silt">Email:</dt>
				<dd>
					<a href="mailto:{complianceOfficer.email}" class="font-medium text-liquor hover:underline">
						{complianceOfficer.email}
					</a>
				</dd>
			</div>
		</dl>

		<div class="mt-5 border-t border-rule pt-4">
			<h3 class="font-serif text-base font-medium text-leaf">Investor Grievances Redressal</h3>
			<p class="mt-1 text-sm text-ink">{grievanceRedressal.contacts}</p>
			<p class="text-sm text-silt tabular-nums">{grievanceRedressal.phone}</p>
		</div>
	</div>

	<div class="rounded-sm border border-rule bg-paper p-6">
		<h2 class="font-serif text-xl font-medium text-leaf">Registrar &amp; Share Transfer Agent</h2>
		<p class="mt-2 font-medium text-ink">{registrar.name}</p>
		<p class="mt-1 text-sm text-ink">{registrar.address}</p>
		<dl class="mt-4 space-y-1 border-t border-rule pt-3 text-sm">
			<div class="flex gap-2">
				<dt class="text-silt">Phone:</dt>
				<dd class="tabular-nums">{registrar.phone}</dd>
			</div>
			<div class="flex gap-2">
				<dt class="text-silt">Fax:</dt>
				<dd class="tabular-nums">{registrar.fax}</dd>
			</div>
			<div class="flex gap-2">
				<dt class="text-silt">Email:</dt>
				<dd>
					<a href="mailto:{registrar.email}" class="font-medium text-liquor hover:underline">
						{registrar.email}
					</a>
				</dd>
			</div>
		</dl>

		<div class="mt-5 border-t border-rule pt-4">
			<h3 class="font-serif text-base font-medium text-leaf">KMP under SEBI Reg. 30(5)</h3>
			<ul class="mt-2 space-y-1.5 text-sm text-ink">
				{#each kmpRegulation30 as person (person.name)}
					<li>
						<span class="font-medium">{person.name}</span> ({person.role}) —
						<span class="tabular-nums">{person.phone}</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</div>
