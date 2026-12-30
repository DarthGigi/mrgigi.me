<script lang="ts">
  import { resolve } from "$app/paths";
  import { navigating, page } from "$app/state";
  import { getCollections } from "./raindrop.remote";

  const { children } = $props();
</script>

<div
  aria-busy={navigating.to !== null}
  class="flex min-w-0 flex-1 transition-opacity aria-busy:opacity-60 aria-busy:delay-150">
  <nav
    aria-label="Collections"
    class={[
      "bg-card pb-16 text-sm lg:sticky lg:top-0 lg:block lg:h-dvh lg:w-64 lg:shrink-0 lg:space-y-1 lg:overflow-y-auto lg:border-e lg:p-2",
      page.params.slug ? "hidden" : "w-full"
    ]}>
    {#each await getCollections() as { _id, count, slug, title } (_id)}
      <a
        href={resolve("/bookmarks/[slug]", { slug })}
        aria-current={slug === page.params.slug ? "page" : undefined}
        class="flex flex-col gap-1 border-b px-4 py-3 wrap-anywhere transition-colors duration-300 hover:bg-muted focus-visible:-outline-offset-2 aria-[current=page]:bg-muted lg:rounded-lg lg:border-0 lg:p-2">
        <span class="font-medium">{title}</span>
        <span class="text-muted-foreground">
          {count}
          {count === 1 ? "bookmark" : "bookmarks"}
        </span>
      </a>
    {/each}
  </nav>
  <main class="min-w-0 flex-1">
    {@render children()}
  </main>
</div>
