<script module lang="ts">
  const TWEETS_COLLECTION_ID = 69170289;

  const savedDate = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "Europe/Amsterdam"
  });
</script>

<script lang="ts">
  import type { RaindropBookmarkItem } from "#lib/types/raindrop";
  import * as Card from "#lib/components/ui/card";
  import CalendarDays from "@lucide/svelte/icons/calendar-days";
  import ImageOffIcon from "@lucide/svelte/icons/image-off";
  import Link2Icon from "@lucide/svelte/icons/link-2";
  import TweetEmbed from "./tweet-embed.svelte";

  let { bookmark }: { bookmark: RaindropBookmarkItem } = $props();
  let coverFailed = $state(false);
  let tweetFailed = $state(false);

  const created = $derived(new Date(bookmark.created));
  const tweetId = $derived(
    !tweetFailed && bookmark.collection.$id === TWEETS_COLLECTION_ID
      ? bookmark.link.match(/\/status\/(\d+)/)?.[1]
      : undefined
  );
  const titleId = $props.id();
</script>

<Card.Root
  class={[
    "group/bookmark relative pt-0",
    tweetId && "gap-3 rounded-none bg-transparent pb-0 shadow-none ring-0"
  ]}>
  {#if tweetId}
    <TweetEmbed id={tweetId} onfail={() => (tweetFailed = true)} />
  {:else}
    <a
      href={bookmark.link}
      target="_blank"
      rel="external noreferrer"
      aria-labelledby={titleId}
      class="absolute inset-0 z-10 rounded-4xl outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset">
    </a>
    <div class="grid h-44 place-items-center bg-muted text-muted-foreground">
      {#if bookmark.cover && !coverFailed}
        <img
          src={bookmark.cover}
          alt=""
          loading="lazy"
          onerror={() => (coverFailed = true)}
          class="h-44 w-full object-cover" />
      {:else}
        <ImageOffIcon class="size-14" />
      {/if}
    </div>
    <Card.Header>
      <Card.Title
        id={titleId}
        class="line-clamp-4 text-lg/snug wrap-anywhere group-hover/bookmark:underline">
        {bookmark.title}
      </Card.Title>
      <Card.Description class="flex min-w-0 items-center gap-1">
        <Link2Icon class="size-4 shrink-0" />
        <span class="truncate">{bookmark.domain}</span>
      </Card.Description>
    </Card.Header>
    {#if bookmark.excerpt}
      <Card.Content>
        <p class="line-clamp-6 text-sm">{bookmark.excerpt}</p>
      </Card.Content>
    {/if}
  {/if}
  {#if !Number.isNaN(created.getTime())}
    <Card.Footer>
      <p class="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
        <CalendarDays class="size-3.5" />
        Saved {savedDate.format(created)}
      </p>
    </Card.Footer>
  {/if}
</Card.Root>
