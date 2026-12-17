<script lang="ts">
	import { Container } from '#lib/components/ui';
	import { company } from '#lib/data/company';
	import { footerGroups } from '#lib/data/navigation';
	import FooterLinkGroup from './FooterLinkGroup.svelte';

	const currentYear = new Date().getFullYear();
	const registeredOffice = company.offices[0];
	const corporateOffice = company.offices[1];
</script>

<footer class="mt-auto border-t border-paper/15 bg-leaf text-paper">
	<Container class="py-8 md:py-16">
		<div class="grid gap-6 md:gap-10 lg:grid-cols-6">
			<div class="lg:col-span-2">
				<p class="font-serif text-xl font-medium text-paper">{company.name}</p>
				<p class="mt-2 max-w-sm text-sm leading-relaxed text-paper/80">
					{company.tagline}. Flagship company of the {company.groupName}, listed on BSE (Scrip Code {company.bseScripCode}, ISIN {company.isin}).
				</p>
				<dl class="mt-5 hidden space-y-3 text-xs text-paper/75 sm:block">
					<div>
						<dt class="font-medium text-paper">{registeredOffice.label}</dt>
						<dd>{registeredOffice.addressLines.join(', ')}</dd>
					</div>
					<div>
						<dt class="font-medium text-paper">{corporateOffice.label}</dt>
						<dd>{corporateOffice.addressLines.join(', ')}</dd>
					</div>
				</dl>
			</div>

			<div class="divide-y divide-paper/15 border-y border-paper/15 md:grid md:grid-cols-4 md:gap-8 md:divide-y-0 md:border-y-0 lg:col-span-4">
				{#each footerGroups as group (group.title)}
					<FooterLinkGroup {group} />
				{/each}
			</div>
		</div>

		<div class="mt-6 flex flex-col gap-3 pt-2 text-xs text-paper/75 sm:flex-row sm:items-center sm:justify-between md:mt-12 md:border-t md:border-paper/15 md:pt-6">
			<div class="space-y-1">
				<p>&copy; {currentYear} {company.name}. All rights reserved.</p>
				<p class="font-medium text-paper/90">Not official website of B&amp;A Group.</p>
			</div>
			<div class="flex flex-wrap items-center gap-4">
				<a href="/investors" class="hover:text-paper hover:underline">Investor disclosures</a>
				<a href="/policies" class="hover:text-paper hover:underline">Statutory policies</a>
				<a href="/sitemap" class="hover:text-paper hover:underline">Sitemap</a>
			</div>
		</div>
	</Container>
</footer>
