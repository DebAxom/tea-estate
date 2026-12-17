<script lang="ts">
	import { onDestroy } from 'svelte';
	import { Button, Icon } from '#lib/components/ui';

	interface BrewPreset {
		id: string;
		label: string;
		seconds: number;
		waterMl: number;
		tempC: number;
		leafDose: string;
		note: string;
	}

	const presets: BrewPreset[] = [
		{
			id: 'classic',
			label: 'Classic hot cup',
			seconds: 180,
			waterMl: 250,
			tempC: 100,
			leafDose: '1 tsp (approx. 2.5 g)',
			note: 'Balanced briskness for black tea or light milk.'
		},
		{
			id: 'milk',
			label: 'Strong milk tea',
			seconds: 240,
			waterMl: 250,
			tempC: 100,
			leafDose: '1 heaped tsp (approx. 3 g)',
			note: 'Full malty body that holds up cleanly with milk and sugar.'
		},
		{
			id: 'iced',
			label: 'Iced tea base',
			seconds: 300,
			waterMl: 250,
			tempC: 100,
			leafDose: '1 heaped tsp (approx. 3 g)',
			note: 'Steep longer so flavour stays crisp when poured over ice.'
		}
	];

	let selectedId = $state('classic');
	let remaining = $state(180);
	let running = $state(false);
	let statusAnnouncement = $state('');
	let intervalId: ReturnType<typeof setInterval> | undefined;

	const activePreset = $derived(presets.find((p) => p.id === selectedId) ?? presets[0]);

	const formattedTime = $derived.by(() => {
		const mins = Math.floor(remaining / 60);
		const secs = remaining % 60;
		return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
	});

	function clearTimer() {
		if (intervalId !== undefined) {
			clearInterval(intervalId);
			intervalId = undefined;
		}
	}

	function selectPreset(preset: BrewPreset) {
		clearTimer();
		running = false;
		selectedId = preset.id;
		remaining = preset.seconds;
		statusAnnouncement = `${preset.label} selected: ${Math.round(preset.seconds / 60)} minutes with ${preset.waterMl} ml boiling water.`;
	}

	function toggleRun() {
		if (running) {
			clearTimer();
			running = false;
			statusAnnouncement = `Brew timer paused at ${formattedTime}.`;
			return;
		}
		if (remaining <= 0) {
			remaining = activePreset.seconds;
		}
		running = true;
		statusAnnouncement = `Brew timer started for ${activePreset.label}.`;
		intervalId = setInterval(() => {
			if (remaining <= 1) {
				clearTimer();
				remaining = 0;
				running = false;
				statusAnnouncement = `Brew complete for ${activePreset.label}. Strain your tea now.`;
			} else {
				remaining -= 1;
			}
		}, 1000);
	}

	function resetTimer() {
		clearTimer();
		running = false;
		remaining = activePreset.seconds;
		statusAnnouncement = `Brew timer reset to ${formattedTime}.`;
	}

	onDestroy(() => {
		clearTimer();
	});
</script>

<div class="rounded-sm border border-rule bg-paper p-6 text-ink md:p-8">
	<div class="flex items-center gap-2 text-leaf">
		<Icon name="clock" class="h-5 w-5" />
		<h3 class="font-serif text-xl font-medium">Brew timer</h3>
	</div>

	<div class="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose tea strength">
		{#each presets as preset (preset.id)}
			<button type="button" onclick={() => selectPreset(preset)} aria-pressed={selectedId === preset.id} class="cursor-pointer rounded-sm border px-3 py-1.5 text-sm font-medium transition-colors {selectedId === preset.id ? 'border-leaf bg-leaf text-paper' : 'border-rule bg-mist text-ink hover:border-leaf'}">
				{preset.label}
			</button>
		{/each}
	</div>

	<dl class="mt-5 grid grid-cols-3 gap-3 border-y border-rule py-4 text-sm tabular-nums">
		<div>
			<dt class="text-xs text-silt">Water</dt>
			<dd class="font-semibold text-leaf">{activePreset.waterMl} ml</dd>
		</div>
		<div>
			<dt class="text-xs text-silt">Temperature</dt>
			<dd class="font-semibold text-leaf">{activePreset.tempC}°C</dd>
		</div>
		<div>
			<dt class="text-xs text-silt">Leaf</dt>
			<dd class="font-semibold text-leaf">{activePreset.leafDose}</dd>
		</div>
	</dl>

	<p class="mt-4 text-sm text-silt">{activePreset.note}</p>

	<div class="mt-6 flex flex-wrap items-center justify-between gap-4">
		<p class="font-serif text-4xl font-medium tracking-tight text-leaf tabular-nums md:text-5xl">
			{formattedTime}
		</p>
		<div class="flex items-center gap-2.5">
			<Button variant="primary" onclick={toggleRun}>
				{running ? 'Pause' : remaining === 0 ? 'Brew again' : 'Start timer'}
			</Button>
			<Button variant="secondary" onclick={resetTimer}>Reset</Button>
		</div>
	</div>

	<p class="sr-only" aria-live="polite" aria-atomic="true">
		{statusAnnouncement}
	</p>
	{#if remaining === 0}
		<p class="mt-4 rounded-sm bg-mist px-4 py-2.5 text-sm font-medium text-leaf">Your brew is ready—strain the leaves now.</p>
	{/if}
</div>
