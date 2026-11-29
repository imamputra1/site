<script lang="ts">
  import { browser } from '$app/environment';
  import { onMount } from 'svelte';
  import { TOPICS, FORMATS, subtopicsOf } from '$lib/taxonomy';
  import type { ContentMeta } from '$lib/types';
  import { filterContent } from '$lib/content';

  let { items, showType = false }: { items: ContentMeta[]; showType?: boolean } = $props();

  // SSR: mulai kosong, jangan baca page.url.searchParams di sini
  // Prerender akan gagal kalau baca searchParams di server
  let query = $state('');
  let topic = $state('');
  let subtopic = $state('');
  let format = $state('');
  let type = $state('');
  let sort = $state<'newest' | 'oldest' | 'shortest'>('newest');
  let hydrated = $state(false);

  // Baru baca URL setelah di browser
  onMount(() => {
    const p = new URLSearchParams(window.location.search);
    query = p.get('query') ?? '';
    topic = p.get('topic') ?? '';
    subtopic = p.get('subtopic') ?? '';
    format = p.get('format') ?? '';
    type = p.get('type') ?? '';
    sort = (p.get('sort') as any) ?? 'newest';
    hydrated = true;
  });

  let subtopics = $derived(topic ? subtopicsOf(topic as any) : []);
  let filtered = $derived(filterContent(items, { topic, subtopic, format, type, query, sort }));

  function reset() {
    query = ''; topic = ''; subtopic = ''; format = ''; type = ''; sort = 'newest';
  }

  // Tulis balik ke URL, hanya setelah hydrated dan hanya di browser
  $effect(() => {
    if (!browser || !hydrated) return;
    const p = new URLSearchParams();
    if (query) p.set('query', query);
    if (topic) p.set('topic', topic);
    if (subtopic) p.set('subtopic', subtopic);
    if (format) p.set('format', format);
    if (type) p.set('type', type);
    if (sort !== 'newest') p.set('sort', sort);
    const q = p.toString();
    window.history.replaceState({}, '', window.location.pathname + (q ? `?${q}` : ''));
  });

  function countForTopic(slug: string) {
    return items.filter((i) => i.topic === slug).length;
  }
</script>

<div class="filter-bar">
  <input bind:value={query} placeholder="Cari judul, deskripsi, tag..." />

  <div class="chips">
    <button onclick={() => { topic = ''; subtopic = ''; }} class:active={!topic}>Semua Topik</button>
    {#each TOPICS as t}
      <button onclick={() => { topic = t.slug; subtopic = ''; }} class:active={topic === t.slug}>
        {t.label} ({countForTopic(t.slug)})
      </button>
    {/each}
  </div>

  {#if topic}
    <div class="chips sub">
      <button onclick={() => subtopic = ''} class:active={!subtopic}>Semua Sub-topik</button>
      {#each subtopics as s}
        <button onclick={() => subtopic = s.slug} class:active={subtopic === s.slug}>{s.label}</button>
      {/each}
    </div>
  {/if}

  <div class="chips">
    <button onclick={() => format = ''} class:active={!format}>Semua Format</button>
    {#each FORMATS as f}
      <button onclick={() => format = f.slug} class:active={format === f.slug}>{f.label}</button>
    {/each}
  </div>

  {#if showType}
    <div class="chips">
      <button onclick={() => type = ''} class:active={!type}>Semua Tipe</button>
      <button onclick={() => type = 'article'} class:active={type === 'article'}>Tulisan</button>
      <button onclick={() => type = 'book'} class:active={type === 'book'}>Library</button>
      <button onclick={() => type = 'project'} class:active={type === 'project'}>Proyek</button>
    </div>
  {/if}

  <div class="row">
    <select bind:value={sort}>
      <option value="newest">Terbaru</option>
      <option value="oldest">Terlama</option>
      <option value="shortest">Bacaan tersingkat</option>
    </select>
    <span>Menampilkan {filtered.length} dari {items.length} karya</span>
    <button onclick={reset}>Reset filter</button>
  </div>

  <div class="results">
    {#each filtered as item}
      <a href={item.type === 'article' ? `/articles/${item.slug}` : item.type === 'book' ? `/library/${item.slug}` : `/projects/${item.slug}`}>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <small>{item.topic} / {item.subtopic || '-'} / {item.format} • {item.readingTime} mnt • {item.publishedDate}</small>
      </a>
    {/each}
    {#if filtered.length === 0}
      <p>Tidak ada hasil. Coba reset filter.</p>
    {/if}
  </div>
</div>

<style>
  .filter-bar { display: flex; flex-direction: column; gap: 1rem; }
  .chips { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .chips button { padding: 0.4rem 0.8rem; border-radius: 999px; border: 1px solid #333; background: transparent; cursor: pointer; }
  .chips button.active { background: #fff; color: #000; }
  .row { display: flex; gap: 1rem; align-items: center; flex-wrap: wrap; }
  .results { display: flex; flex-direction: column; gap: 1rem; }
  .results a { display: block; border: 1px solid #222; padding: 1rem; border-radius: 0.75rem; text-decoration: none; }
</style>
