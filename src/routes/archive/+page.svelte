<script lang="ts">
  import FilterBar from '$lib/components/filter-bar.svelte';
  let { data } = $props();
</script>

<h1>Arsip</h1>
<p>Semua karya: Tulisan, Library, Proyek. Filter berdasarkan topik, sub-topik, format.</p>
<FilterBar items={data.items} showType={true} />
