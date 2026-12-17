<script lang="ts">
	import { Button } from '#lib/components/ui';
	import { company } from '#lib/data/company';
	import { teas } from '#lib/data/products';

	interface Props {
		defaultTea?: string;
	}

	let { defaultTea = '' }: Props = $props();

	let name = $state('');
	let organisation = $state('');
	let email = $state('');
	let teaSelection = $state('');
	let quantity = $state('');
	let destination = $state('');
	let notes = $state('');
	let submitted = $state(false);
	let errorMessage = $state('');

	$effect(() => {
		if (defaultTea && !teaSelection) {
			teaSelection = defaultTea;
		}
	});

	const contactEmail = company.offices[0]?.email ?? 'contact@barooahs.in';

	const mailtoHref = $derived.by(() => {
		const subject = `Trade Enquiry${teaSelection ? `: ${teaSelection}` : ''} — ${organisation || name || 'Buyer'}`;
		const body = [`Name: ${name}`, `Company / Organisation: ${organisation || '—'}`, `Email: ${email}`, `Tea / Grade interest: ${teaSelection || 'Assam CTC Black Tea'}`, `Estimated quantity / frequency: ${quantity || '—'}`, `Destination: ${destination || '—'}`, '', 'Notes:', notes || '—'].join('\n');
		return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
	});

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		errorMessage = '';
		if (!name.trim() || !email.trim() || !destination.trim()) {
			errorMessage = 'Please complete your name, email address, and destination.';
			return;
		}
		// TODO: wire to server form action or form endpoint once hosting mode is confirmed
		submitted = true;
	}
</script>

<form onsubmit={handleSubmit} class="rounded-sm border border-rule bg-paper p-6 md:p-8" novalidate>
	<h3 class="font-serif text-2xl font-medium text-leaf">Trade &amp; bulk tea enquiry</h3>
	<p class="mt-2 text-sm leading-relaxed text-silt">
		For auction buyers, packers and domestic trade enquiries. Complete the details below to prepare a direct enquiry to {contactEmail}.
	</p>

	{#if errorMessage}
		<div role="alert" class="mt-4 rounded-sm border border-cup bg-cup/10 px-4 py-3 text-sm font-medium text-cup">
			{errorMessage}
		</div>
	{/if}

	<div class="mt-6 grid gap-4 sm:grid-cols-2">
		<div>
			<label for="enquiry-name" class="mb-1.5 block text-sm font-medium text-leaf">Your name *</label>
			<input id="enquiry-name" type="text" required bind:value={name} class="w-full rounded-sm border border-rule bg-paper px-3 py-2 text-base text-ink" />
		</div>
		<div>
			<label for="enquiry-org" class="mb-1.5 block text-sm font-medium text-leaf">Company / Firm</label>
			<input id="enquiry-org" type="text" bind:value={organisation} class="w-full rounded-sm border border-rule bg-paper px-3 py-2 text-base text-ink" />
		</div>
		<div>
			<label for="enquiry-email" class="mb-1.5 block text-sm font-medium text-leaf">Email address *</label>
			<input id="enquiry-email" type="email" required bind:value={email} class="w-full rounded-sm border border-rule bg-paper px-3 py-2 text-base text-ink" />
		</div>
		<div>
			<label for="enquiry-tea" class="mb-1.5 block text-sm font-medium text-leaf">Tea or estate</label>
			<select id="enquiry-tea" bind:value={teaSelection} class="w-full rounded-sm border border-rule bg-paper px-3 py-2 text-base text-ink">
				<option value="">Select an estate or range…</option>
				{#each teas as tea (tea.slug)}
					<option value={tea.name}>{tea.name}</option>
				{/each}
			</select>
		</div>
		<div>
			<label for="enquiry-quantity" class="mb-1.5 block text-sm font-medium text-leaf">Volume / sacks</label>
			<input id="enquiry-quantity" type="text" placeholder="e.g. 20 Kraft paper sacks" bind:value={quantity} class="w-full rounded-sm border border-rule bg-paper px-3 py-2 text-base text-ink placeholder:text-silt" />
		</div>
		<div>
			<label for="enquiry-destination" class="mb-1.5 block text-sm font-medium text-leaf">Destination city / state *</label>
			<input id="enquiry-destination" type="text" required placeholder="e.g. Guwahati, Kolkata, Mumbai" bind:value={destination} class="w-full rounded-sm border border-rule bg-paper px-3 py-2 text-base text-ink placeholder:text-silt" />
		</div>
	</div>

	<div class="mt-4">
		<label for="enquiry-notes" class="mb-1.5 block text-sm font-medium text-leaf">Grade preference or notes</label>
		<textarea id="enquiry-notes" rows="3" bind:value={notes} class="w-full rounded-sm border border-rule bg-paper px-3 py-2 text-base text-ink"></textarea>
	</div>

	<div class="mt-6 flex flex-wrap items-center gap-4">
		<Button type="submit" variant="primary">Prepare enquiry</Button>
		{#if submitted}
			<a href={mailtoHref} class="inline-flex items-center rounded-sm border border-leaf px-4 py-2 text-sm font-medium text-leaf hover:bg-leaf hover:text-paper">
				Open in email client ({contactEmail})
			</a>
		{/if}
	</div>

	{#if submitted}
		<p role="status" class="mt-3 text-sm text-leaf">
			Enquiry summary prepared. Use the email button above, or write directly to <a href="mailto:{contactEmail}" class="font-medium text-liquor underline">{contactEmail}</a>.
		</p>
	{/if}
</form>
