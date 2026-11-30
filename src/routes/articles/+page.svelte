<script lang="ts">
	import { onDestroy } from 'svelte';
	import { createWebHaptics } from 'web-haptics/svelte';

	import Metadata from '$lib/components/metadata.svelte';
	import FilterBar from '$lib/components/filter-bar.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const { trigger, destroy } = createWebHaptics();

	onDestroy(destroy);

	// Map Article -> ContentMeta yang dipakai FilterBar
	// type: 'article' ditambahkan, sisanya dipertahankan
	let items = $derived(
		data.articles.map((a) => ({
			...a,
			type: 'article' as const,
			tags: (a as any).tags ?? [],
			readingTime: (a as any).readingTime ?? 0,
			year: a.publishedDate ? new Date(a.publishedDate).getFullYear() : 0
		}))
	);
</script>

<Metadata
	title="Articles | Imam Putra"
	description="Discover the latest articles, delve into the world of technology, and explore the latest trends in the tech industry. Stay up-to-date with the latest news, and immerse yourself in the world of technology."
/>

<h1 class="sr-only">Imam Putra's Articles</h1>

<FilterBar {items}>
	{#snippet children(filtered)}
		<div class="grid gap-2 lg:grid-cols-2">
			{#each filtered as article, i (i)}
				<div class="flex flex-col gap-y-2 border border-[#898989]/20 p-2 md:gap-y-2.5 lg:gap-y-5">
					<h2 class="text-lg font-semibold text-[#C6C6C6] md:text-xl lg:text-2xl">
						<a
							onclick={() => trigger()}
							href={`/articles/${article.slug}`}
							aria-label={`View details for article: ${article.title}`}
							data-umami-event="article-click"
							data-umami-event-title={article.title}
							data-umami-event-location="title"
						>
							{article.title}
						</a>
					</h2>

					<p class="line-clamp-4 flex-1 text-sm">{article.description}</p>
					<div class="flex flex-wrap items-center justify-between gap-2 text-sm">
						<p>Published on {article.publishedDate} • Oleh {(article.authors ?? ['Imam Putra']).join(' & ')}</p>
						<a
							onclick={() => trigger()}
							href={`/articles/${article.slug.toLowerCase()}`}
							class="flex items-center justify-center gap-2 gap-x-2 bg-[#898989] px-2.5 py-0.5 text-[#131313] select-none"
							aria-label={`Read more about ${article.title}`}
							data-umami-event="article-click"
							data-umami-event-title={article.title}
							data-umami-event-location="button"
						>
							Read more &gt;&gt;
						</a>
					</div>
				</div>
			{/each}
		</div>
		{#if filtered.length === 0}
			<p class="text-sm">Tidak ada hasil. Coba reset filter.</p>
		{/if}
	{/snippet}
</FilterBar>
