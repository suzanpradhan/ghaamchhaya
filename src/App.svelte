<script>
  import { onMount } from 'svelte';
  import {
    ARTIST, ALBUM, VIDEO_SRC, LINKS, PLAYLIST_EMBED, LABEL, TRACKS,
    TOUR_NAME, TOUR_SPONSOR, SHOWS,
  } from './data.js';
  import { isPast, showParts, addToCalendar, formatPrice } from './tour.js';

  const LOCKUP = '/images/tour/ghaamchhaya-tour-lockup.png';
  const BUTTERFLY = '/images/tour/butterfly.png';
  const CUTOUT = '/images/tour/yabesh-cutout.webp';

  let now = $state(Date.now());
  let video;
  let menuOpen = $state(false);

  const upcoming = $derived(SHOWS.filter((s) => !isPast(s, now)));
  const past = $derived(SHOWS.filter((s) => isPast(s, now)));
  const nextShow = $derived(upcoming[0]);

  const NAV = [
    ['Tour', '#tour'],
    ['Album', '#album'],
    ['Listen', '#listen'],
    ['Shop', '#shop'],
  ];

  const PLATFORMS = [
    ['Spotify', LINKS.spotify],
    ['YouTube Music', LINKS.youtubeMusic],
    ['Apple Music', LINKS.appleMusic],
    ['YouTube', LINKS.youtube],
    ['Deezer', LINKS.deezer],
  ];

  const SOCIALS = [
    ['Instagram', LINKS.instagram],
    ['Threads', LINKS.threads],
    ['Apparel', LINKS.apparel],
    ['Spotify', LINKS.spotify],
    ['YouTube', LINKS.youtube],
  ];

  const totalSeconds = TRACKS.reduce((sum, t) => {
    const [m, s] = t.duration.split(':').map(Number);
    return sum + m * 60 + s;
  }, 0);
  const totalMinutes = Math.round(totalSeconds / 60);

  // Sun → shade: dots dim across the album, from Ghaam (1) to Chhaya (25).
  const trackTone = (i) => `rgb(236 228 206 / ${1 - (i / (TRACKS.length - 1)) * 0.85})`;

  onMount(() => {
    const tryPlay = () => video?.play().catch(() => {});
    const onInteraction = () => {
      if (video) video.muted = true;
      tryPlay();
    };
    document.addEventListener('touchstart', onInteraction, { passive: true, once: true });
    document.addEventListener('click', onInteraction, { once: true });
    video?.addEventListener('canplay', tryPlay, { once: true });
    tryPlay();

    const timer = setInterval(() => (now = Date.now()), 60000);

    return () => {
      clearInterval(timer);
      document.removeEventListener('touchstart', onInteraction);
      document.removeEventListener('click', onInteraction);
    };
  });
</script>

<div class="grain" aria-hidden="true"></div>

<!-- NAV -->
<header class="fixed inset-x-0 top-0 z-50 mix-blend-difference text-white">
  <nav class="flex items-center justify-between px-5 md:px-10 py-5">
    <a href="#top" class="font-serif uppercase text-xl tracking-wide">{ALBUM}</a>
    <ul class="hidden md:flex gap-8 font-serif uppercase text-lg tracking-wide">
      {#each NAV as [label, href]}
        <li><a {href} class="hover:opacity-60 transition-opacity">{label}</a></li>
      {/each}
    </ul>
    <button
      class="md:hidden font-serif uppercase text-lg tracking-wide"
      aria-expanded={menuOpen}
      aria-controls="mobile-menu"
      onclick={() => (menuOpen = !menuOpen)}
    >
      {menuOpen ? 'Close' : 'Menu'}
    </button>
  </nav>
</header>

{#if menuOpen}
  <div id="mobile-menu" class="fixed inset-0 z-40 bg-paper text-ink flex flex-col justify-center px-8 md:hidden">
    <img src={BUTTERFLY} alt="" class="w-14 mb-8" />
    {#each NAV as [label, href]}
      <a {href} class="font-serif uppercase text-6xl leading-none py-2" onclick={() => (menuOpen = false)}>{label}</a>
    {/each}
  </div>
{/if}

<main id="top">
  <!-- HERO -->
  <section class="relative h-[100svh] overflow-hidden bg-black text-white">
    <div class="video-bg">
      <video
        bind:this={video}
        class="h-full w-full object-cover"
        autoplay
        loop
        muted
        playsinline
        disablepictureinpicture
        preload="auto"
        poster="/images/hero-poster.webp"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>
    </div>
    <div class="absolute inset-0 z-[2] bg-gradient-to-t from-black/85 via-black/25 to-black/10"></div>

    <div class="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 reveal">
      <h1 class="w-full max-w-4xl">
        <span class="sr-only">{ARTIST} – {TOUR_NAME}</span>
        <img src={LOCKUP} alt="" class="w-full invert" />
      </h1>
      <div class="mt-10 flex flex-wrap justify-center gap-3">
        <a href="#tour" class="btn btn-light">Get tickets</a>
        <a href="#listen" class="btn btn-ghost">Listen to the album</a>
      </div>
    </div>

    {#if nextShow}
      {@const p = showParts(nextShow)}
      <a
        href={nextShow.tickets}
        target="_blank"
        rel="noopener"
        class="absolute z-10 bottom-6 inset-x-5 md:inset-x-auto md:right-10 md:bottom-10 flex items-center gap-4 md:w-80 border border-white/30 rounded-sm px-4 py-3 backdrop-blur-sm bg-black/25 hover:bg-white hover:text-black transition-colors"
      >
        <span class="font-serif text-4xl leading-none tabular-nums">{p.day}</span>
        <span class="text-sm leading-tight">
          <span class="block text-[10px] uppercase tracking-[0.25em] opacity-70">Next · {p.weekday} {p.month}</span>
          <span class="block font-bold text-base">{nextShow.city}</span>
          <span class="opacity-75">{nextShow.venue ?? 'Venue TBA'}</span>
        </span>
        <span class="ml-auto text-xs uppercase tracking-wide">Tickets →</span>
      </a>
    {/if}
  </section>

  <!-- TOUR (paper, poster style) -->
  <section id="tour" class="relative bg-paper text-ink px-5 md:px-10 py-24 md:py-36 overflow-hidden">
    <!-- Mobile/tablet: faded cut-out watermark behind the dates. -->
    <img
      src={CUTOUT}
      alt=""
      class="lg:hidden absolute bottom-0 -right-[30%] w-[110%] max-w-[640px] opacity-[0.13] grayscale pointer-events-none select-none"
      loading="lazy"
    />
    <div class="relative z-[1] grid lg:grid-cols-12 gap-12">
      <div class="lg:col-span-8">
        <p class="label">{TOUR_SPONSOR} presents</p>
        <h2 class="mt-3 flex items-start gap-4">
          <span class="font-serif uppercase leading-[0.85] text-[18vw] md:text-[9rem]">Nepal Tour</span>
          <span class="font-bold text-3xl md:text-5xl tracking-tight mt-2">2026</span>
        </h2>
        <p class="mt-6 max-w-lg text-ink/65">
          Five cities, one album. Shows start at 5 PM. Remaining venues to be announced. Tickets on Khalti.
        </p>

        {#if upcoming.length}
          <ul class="mt-14 border-t border-ink">
            {#each upcoming as s, i (s.date)}
              {@const p = showParts(s)}
              <li class="show-row grid grid-cols-[4.5rem_1fr] md:grid-cols-[7rem_1fr_auto] gap-x-5 gap-y-4 items-center py-7 border-b border-ink/25">
                <div class="leading-none">
                  <span class="block text-[11px] tracking-[0.2em] text-ink/55">{p.weekday}</span>
                  <span class="block font-serif text-5xl md:text-6xl tabular-nums">{p.day}</span>
                  <span class="block text-xs tracking-[0.2em] mt-1">{p.month}</span>
                </div>
                <div>
                  <h3 class="font-serif uppercase text-4xl md:text-6xl leading-none">
                    {s.city}
                    {#if i === 0}<span class="align-middle ml-2 font-sans text-[10px] tracking-[0.2em] bg-ink text-paper px-2 py-1 rounded-full font-bold">NEXT</span>{/if}
                  </h3>
                  <p class="mt-2 text-sm text-ink/60">
                    {s.venue ?? 'Venue TBA'} · {p.time} · {formatPrice(s.price)}
                  </p>
                </div>
                <div class="col-span-2 md:col-span-1 flex gap-2 md:justify-end">
                  <a href={s.tickets} target="_blank" rel="noopener" class="btn btn-ink">Tickets</a>
                  <button class="btn btn-outline" onclick={() => addToCalendar(s, TOUR_NAME, ARTIST)}>
                    Add to calendar
                  </button>
                </div>
              </li>
            {/each}
          </ul>
        {:else}
          <p class="mt-14 font-serif text-4xl">That's the tour. Thank you, Nepal.</p>
        {/if}

        {#if past.length}
          <details class="mt-10 text-ink/55">
            <summary class="cursor-pointer text-sm uppercase tracking-[0.2em]">Past shows ({past.length})</summary>
            <ul class="mt-4">
              {#each past as s (s.date)}
                {@const p = showParts(s)}
                <li class="flex gap-6 py-3 border-b border-ink/15 text-sm">
                  <span class="w-20 tabular-nums">{p.day} {p.month}</span>
                  <span class="font-bold">{s.city}</span>
                  <span>{s.venue ?? ''}</span>
                </li>
              {/each}
            </ul>
          </details>
        {/if}
      </div>

      <div class="lg:col-span-4 relative hidden lg:block">
        <img src={CUTOUT} alt="{ARTIST}" class="sticky top-24 w-full" loading="lazy" />
      </div>
    </div>
    <img src={BUTTERFLY} alt="" class="absolute right-6 top-10 w-16 md:w-24 opacity-90 -rotate-12 lg:hidden" />
  </section>

  <!-- ALBUM (dusk, from the cover) -->
  <section id="album" class="bg-dusk text-paper px-5 md:px-10 py-24 md:py-36">
    <div class="grid md:grid-cols-12 gap-12 md:gap-16">
      <div class="md:col-span-5">
        <div class="md:sticky md:top-24">
          <img src="/images/album/ghaamchhaya-cover.jpg" alt="{ALBUM} album cover" class="w-full aspect-square object-cover rounded-sm shadow-2xl" loading="lazy" />
          <dl class="mt-6 grid grid-cols-3 gap-4 text-sm">
            <div><dt class="label">Tracks</dt><dd class="font-bold">{TRACKS.length}</dd></div>
            <div><dt class="label">Length</dt><dd class="font-bold">{totalMinutes} min</dd></div>
            <div><dt class="label">Label</dt><dd class="font-bold">{LABEL}</dd></div>
          </dl>
        </div>
      </div>

      <div class="md:col-span-7">
        <p class="label">The debut album</p>
        <h2 class="section-title"><span lang="ne">घामछाया</span><span class="sr-only">{' '}({ALBUM})</span></h2>
        <p class="mt-6 max-w-xl text-lg text-paper/70">
          Twenty-five songs that open in <em class="font-serif text-2xl">Ghaam</em> and close in <em class="font-serif text-2xl">Chhaya</em>.
        </p>

        <ol class="mt-12 border-t border-paper/25">
          {#each TRACKS as t, i}
            <li class="track-row grid grid-cols-[2.75rem_1fr_auto] items-baseline gap-3 py-4 border-b border-paper/15">
              <span class="flex items-center gap-2 text-sm tabular-nums text-paper/50">
                <span class="size-1.5 rounded-full shrink-0" style:background={trackTone(i)}></span>
                {String(t.n).padStart(2, '0')}
              </span>
              <span>
                <span class="text-lg md:text-xl font-bold tracking-tight" class:font-serif={t.title === ALBUM} class:title-track={t.title === ALBUM}>{t.title}</span>
                {#if t.feat}<span class="block md:inline md:ml-2 text-sm text-paper/50">feat. {t.feat}</span>{/if}
              </span>
              <span class="text-sm tabular-nums text-paper/50">{t.duration}</span>
            </li>
          {/each}
        </ol>
      </div>
    </div>
  </section>

  <!-- LISTEN -->
  <section id="listen" class="bg-paper text-ink px-5 md:px-10 py-24 md:py-36">
    <div class="grid md:grid-cols-12 gap-12">
      <div class="md:col-span-5">
        <p class="label">Stream</p>
        <h2 class="section-title !text-[clamp(3.5rem,6.5vw,6.5rem)]">Listen<br />everywhere</h2>
        <ul class="mt-10 border-t border-ink">
          {#each PLATFORMS as [name, href]}
            <li>
              <a {href} target="_blank" rel="noopener" class="group flex items-center justify-between py-4 border-b border-ink/25 text-xl font-bold tracking-tight">
                {name}
                <span class="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </li>
          {/each}
        </ul>
      </div>
      <div class="md:col-span-7">
        <div class="aspect-video w-full overflow-hidden rounded-sm bg-ink shadow-2xl">
          <iframe
            class="h-full w-full"
            src={PLAYLIST_EMBED}
            title="{ALBUM} – full album on YouTube"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>
      </div>
    </div>
  </section>

  <!-- SHOP: album + apparel -->
  <section id="shop" class="bg-ink text-paper px-5 md:px-10 py-24 md:py-32">
    <p class="label">Shop</p>
    <h2 class="section-title">Sun / Shade</h2>
    <div class="mt-14 grid md:grid-cols-2 gap-px bg-paper/20 border border-paper/20">
      <a href={LINKS.shop} target="_blank" rel="noopener" class="shop-card group bg-ink p-8 md:p-12 flex flex-col gap-10 hover:bg-paper hover:text-ink transition-colors">
        <span class="label">Physical album</span>
        <span>
          <span class="block font-serif uppercase text-5xl md:text-6xl leading-none">{ALBUM}</span>
          <span class="mt-3 block text-sm opacity-60">Via {LABEL}</span>
        </span>
        <span class="text-sm uppercase tracking-wide">Buy now →</span>
      </a>
      <a href={LINKS.apparel} target="_blank" rel="noopener" class="shop-card group bg-ink p-8 md:p-12 flex flex-col gap-10 hover:bg-paper hover:text-ink transition-colors">
        <span class="label">Apparel</span>
        <span>
          <span class="block font-serif text-5xl md:text-6xl leading-none" lang="ne">घामछायां</span>
          <span class="mt-3 block text-sm opacity-60">@ghaamchhaya2059 on Instagram</span>
        </span>
        <span class="text-sm uppercase tracking-wide">See the drop →</span>
      </a>
    </div>
  </section>
</main>

<footer class="bg-ink text-paper/55 border-t border-paper/15 px-5 md:px-10 py-12 grid gap-8 md:grid-cols-3 md:items-center text-sm">
  <img src="/gc_code.svg" alt="" class="w-20 opacity-70" />
  <ul class="flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
    {#each SOCIALS as [name, href]}
      <li><a {href} target="_blank" rel="noopener" class="hover:text-paper transition-colors">{name}</a></li>
    {/each}
  </ul>
  <p class="md:text-right">© 2026 {ARTIST} · {LABEL}</p>
</footer>
