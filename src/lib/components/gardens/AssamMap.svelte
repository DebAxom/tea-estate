<script lang="ts">
	import { gardens } from '#lib/data/gardens';

	interface Props {
		dark?: boolean;
	}

	let { dark = false }: Props = $props();
	let activeBelt = $state<'all' | 'Golaghat' | 'Jorhat' | 'Charaideo'>('all');

	const mapPositions: Record<string, { x: number; y: number; dx?: number }> = {
		moheema: { x: 115, y: 175 },
		mokrung: { x: 180, y: 205 },
		gatoonga: { x: 295, y: 165 },
		samaguri: { x: 340, y: 135 },
		sangsua: { x: 390, y: 165 },
		kuhum: { x: 365, y: 215 },
		salkathoni: { x: 525, y: 145 },
		barasali: { x: 590, y: 115 }
	};

	const belts: ('all' | 'Golaghat' | 'Jorhat' | 'Charaideo')[] = ['all', 'Golaghat', 'Jorhat', 'Charaideo'];
</script>

<div class="rounded-sm border p-5 md:p-6 {dark ? 'border-paper/20 bg-paper/5 text-paper' : 'border-rule bg-paper text-ink'}">
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<h3 class="font-serif text-lg font-medium {dark ? 'text-paper' : 'text-leaf'}">South Bank of the Brahmaputra, Upper Assam</h3>
			<p class="text-xs {dark ? 'text-paper/75' : 'text-silt'}">Schematic view across Golaghat, Jorhat and Charaideo (Sibsagar) tea districts. Select any garden to visit its page.</p>
		</div>
		<div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter gardens by district">
			{#each belts as belt (belt)}
				<button type="button" onclick={() => (activeBelt = belt)} aria-pressed={activeBelt === belt} class="cursor-pointer rounded-sm border px-2.5 py-1 text-xs font-medium transition-colors {activeBelt === belt ? 'border-liquor bg-liquor text-paper' : dark ? 'border-paper/30 text-paper/85 hover:border-paper' : 'border-rule text-ink hover:border-leaf'}">
					{belt === 'all' ? 'All belts' : belt}
				</button>
			{/each}
		</div>
	</div>

	<div class="mt-5 overflow-hidden rounded-sm border {dark ? 'border-paper/15 bg-leaf' : 'border-rule bg-mist'}">
		<svg viewBox="0 0 700 270" role="img" aria-label="Schematic map showing B & A Limited's eight gardens along the South Bank of the Brahmaputra River in Upper Assam" class="h-auto w-full">
			<!-- Brahmaputra River band -->
			<path d="M 0 58 Q 180 35 350 56 T 700 42 L 700 84 Q 520 96 350 82 T 0 92 Z" fill="currentColor" class={dark ? 'text-paper/15' : 'text-leaf/15'} />
			<text x="24" y="72" class="fill-current text-[12px] font-medium {dark ? 'text-paper/75' : 'text-leaf/80'}"> Brahmaputra River (South Bank tea belt) </text>

			<!-- District labels -->
			<text x="120" y="250" class="fill-current text-[11px] font-semibold {dark ? 'text-paper/65' : 'text-silt'}"> GOLAGHAT </text>
			<text x="330" y="250" class="fill-current text-[11px] font-semibold {dark ? 'text-paper/65' : 'text-silt'}"> JORHAT </text>
			<text x="515" y="250" class="fill-current text-[11px] font-semibold {dark ? 'text-paper/65' : 'text-silt'}"> CHARAIDEO / SIBSAGAR </text>

			<!-- Garden pins -->
			{#each gardens as garden (garden.slug)}
				{@const pos = mapPositions[garden.slug]}
				{@const dimmed = activeBelt !== 'all' && garden.district !== activeBelt}
				{#if pos}
					<a href="/gardens/{garden.slug}" class="transition-opacity {dimmed ? 'opacity-25' : 'opacity-100'}">
						<circle cx={pos.x} cy={pos.y} r={garden.hasFactory ? 8 : 6} fill={garden.hasFactory ? 'var(--color-liquor)' : 'var(--color-flush)'} stroke={dark ? 'var(--color-paper)' : 'var(--color-leaf)'} stroke-width="2" />
						<text x={pos.x} y={pos.y - 13} text-anchor="middle" class="fill-current text-[11px] font-medium {dark ? 'text-paper' : 'text-ink'}">
							{garden.name.replace(' Tea Estate', '')}
						</text>
					</a>
				{/if}
			{/each}
		</svg>
	</div>

	<div class="mt-3 flex flex-wrap items-center gap-5 text-xs {dark ? 'text-paper/80' : 'text-silt'}">
		<span class="inline-flex items-center gap-2">
			<span class="inline-block h-3 w-3 rounded-full bg-liquor" aria-hidden="true"></span>
			Garden with tea factory
		</span>
		<span class="inline-flex items-center gap-2">
			<span class="inline-block h-3 w-3 rounded-full bg-flush" aria-hidden="true"></span>
			Tea garden
		</span>
	</div>
</div>
