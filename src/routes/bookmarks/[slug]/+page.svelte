<script lang="ts">
  import BookmarkCard from "#lib/components/bookmarks/bookmark-card.svelte";
  import { DATA } from "#lib/data/resume";
  import { Button } from "#lib/components/ui/button";
  import ArrowLeft from "@lucide/svelte/icons/arrow-left";
  import BookmarkXIcon from "@lucide/svelte/icons/bookmark-x";
  import { error } from "@sveltejs/kit";
  import { getBookmarkItems, getCollections } from "../raindrop.remote";
  import type { PageProps } from "./$types";

  const { params }: PageProps = $props();
  const collection = $derived(
    (await getCollections()).find(({ slug }) => slug === params.slug) ??
      error(404, "Collection not found")
  );
  const bookmarks = $derived(await getBookmarkItems(collection._id));
</script>

<svelte:head>
  <title>{collection.title} | {DATA.name}</title>
</svelte:head>

<div class="px-6 pt-8 pb-16 lg:px-8 lg:pt-24">
  <div class="@container mx-auto lg:max-w-3xl">
    <Button href="/bookmarks" variant="outline" class="lg:hidden">
      <ArrowLeft />
      Back to bookmarks
    </Button>
    <h1 class="my-6 text-3xl font-semibold text-balance wrap-anywhere lg:mt-0">
      {collection.title}
    </h1>

    <div class="grid items-start gap-4 @lg:grid-cols-2">
      {#each bookmarks as bookmark (bookmark._id)}
        <BookmarkCard {bookmark} />
      {:else}
        <div
          class="flex flex-col items-center gap-4 rounded-2xl border border-dashed p-12 text-center @lg:col-span-2">
          <div class="flex size-10 items-center justify-center rounded-xl bg-muted">
            <BookmarkXIcon class="size-5" />
          </div>
          <p class="text-lg font-medium tracking-tight">No bookmarks found</p>
        </div>
      {/each}
    </div>
  </div>
</div>
