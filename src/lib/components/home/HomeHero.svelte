<script lang="ts">
	import { Container, LinkButton } from '#lib/components/ui';
	import { company } from '#lib/data/company';

	let videoEl: HTMLVideoElement | undefined = $state();

	$effect(() => {
		const video = videoEl;
		if (!video) return;

		const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		const syncPlayback = () => {
			if (mediaQuery.matches) {
				video.pause();
			} else {
				void video.play().catch(() => {});
			}
		};

		syncPlayback();
		mediaQuery.addEventListener('change', syncPlayback);
		return () => mediaQuery.removeEventListener('change', syncPlayback);
	});
</script>

<!-- Tea garden background video and matching poster frame -->
<section class="relative overflow-hidden bg-ink pt-36 pb-24 text-paper md:pt-48 md:pb-36">
	<video bind:this={videoEl} class="pointer-events-none absolute inset-0 h-full w-full object-cover" autoplay muted loop playsinline preload="auto" poster="/videos/tea-garden-poster.jpg" aria-hidden="true" tabindex="-1">
		<source src="/videos/tea-garden.mp4" type="video/mp4" />
	</video>
	<div class="pointer-events-none absolute inset-0 bg-black/65" aria-hidden="true"></div>
	<Container class="relative z-10">
		<div class="max-w-4xl">
			<p class="text-sm font-medium text-paper/90">Upper Assam · Golaghat, Jorhat &amp; Sibsagar</p>
			<h1 class="mt-4 font-serif text-4xl leading-[1.06] font-medium tracking-tight text-paper sm:text-6xl xl:text-[5.5rem]">
				{company.tagline}
			</h1>
			<p class="mt-6 max-w-2xl text-lg leading-relaxed text-paper/90 md:text-xl">Eight tea gardens on the South Bank of the Brahmaputra, three certified CTC processing centres, and single-origin Assam tea from garden to cup.</p>
			<div class="mt-9 flex flex-wrap gap-4">
				<LinkButton href="/teas" variant="primary">Explore our teas</LinkButton>
				<LinkButton href="/gardens" variant="ghost-light">Visit our gardens</LinkButton>
			</div>
		</div>
	</Container>
</section>
