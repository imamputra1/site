<script lang="ts">
  import FilterBar from '$lib/components/filter-bar.svelte';
  let { data } = $props();
</script>

<h1>Library</h1>
<p>Buku yang dibaca + catatan. Bukan ringkasan buku, tapi 1 ide yang dipakai.</p>
<FilterBar items={data.items} />
