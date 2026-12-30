<script lang="ts">
  import { onNavigate } from "$app/navigation";
  import { page } from "$app/state";
  import { DATA } from "#lib/data/resume";
  import { Button } from "#lib/components/ui/button";
  import ArrowUpRightIcon from "@lucide/svelte/icons/arrow-up-right";
  import BookmarkIcon from "@lucide/svelte/icons/bookmark";
  import HouseIcon from "@lucide/svelte/icons/house";
  import PanelLeftIcon from "@lucide/svelte/icons/panel-left";
  import type { Component } from "svelte";

  type Link = { name: string; url: string; icon: Component<{ class?: string }> };

  const pages: Link[] = [
    { name: "Home", url: "/", icon: HouseIcon },
    { name: "Bookmarks", url: "/bookmarks", icon: BookmarkIcon }
  ];

  let collapsed = $state(false);
  let menu: HTMLDialogElement;

  const section = $derived(`/${page.url.pathname.split("/")[1]}`);

  onNavigate(() => menu.close());
</script>

{#snippet item({ name, url, icon: Icon }: Link, external = false)}
  <li>
    <a
      href={url}
      target={external ? "_blank" : undefined}
      rel={external ? "external noreferrer" : undefined}
      aria-current={url === page.url.pathname ? "page" : url === section ? "true" : undefined}
      class={[
        "flex items-center gap-2 overflow-hidden rounded-full px-3 py-2 outline-none group-data-collapsed/nav:size-8 group-data-collapsed/nav:p-2 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
        url === section && "bg-muted font-medium"
      ]}>
      <Icon class="size-4 shrink-0" />
      <span class="truncate">{name}</span>
      {#if external}<ArrowUpRightIcon class="ms-auto size-4 shrink-0" />{/if}
    </a>
  </li>
{/snippet}

{#snippet items()}
  <ul class="flex flex-col gap-1">
    {#each pages as link (link.url)}{@render item(link)}{/each}
  </ul>
  <p
    aria-hidden="true"
    class="mt-6 flex h-8 shrink-0 items-center px-3 text-xs font-medium text-muted-foreground transition-[margin,opacity] duration-200 ease-linear group-data-collapsed/nav:pointer-events-none group-data-collapsed/nav:-mt-2 group-data-collapsed/nav:opacity-0">
    Links
  </p>
  <ul aria-label="Links" class="flex flex-col gap-1">
    {#each Object.values(DATA.social) as link (link.url)}{@render item(link, true)}{/each}
  </ul>
{/snippet}

<nav
  aria-label="Main"
  data-collapsed={collapsed || undefined}
  class="group/nav sticky top-0 hidden h-dvh w-64 shrink-0 flex-col overflow-x-hidden overflow-y-auto border-e bg-card p-2 text-sm transition-[width] duration-200 ease-linear data-collapsed:w-12 motion-reduce:transition-none md:flex">
  {@render items()}
  <Button
    variant="ghost"
    size="icon-sm"
    class="mt-auto aria-expanded:bg-transparent"
    aria-label="Menu"
    aria-expanded={!collapsed}
    onclick={() => (collapsed = !collapsed)}>
    <PanelLeftIcon />
  </Button>
</nav>

<Button
  variant="ghost"
  size="icon-sm"
  class="fixed right-2 bottom-2 z-50 after:absolute after:-inset-1.5 md:hidden"
  aria-label="Open menu"
  aria-haspopup="dialog"
  onclick={() => menu.showModal()}>
  <PanelLeftIcon />
</Button>
<dialog
  bind:this={menu}
  aria-label="Menu"
  class="fixed inset-y-0 start-0 m-0 h-dvh max-h-none w-3/4 max-w-sm overscroll-contain border-e bg-card text-sm text-card-foreground opacity-0 transition transition-discrete duration-200 backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-black/30 backdrop:backdrop-blur-sm open:opacity-100 motion-safe:-translate-x-10 motion-safe:open:translate-x-0 starting:open:opacity-0 motion-safe:starting:open:-translate-x-10"
  onclick={(event) => event.target === event.currentTarget && menu.close()}>
  <nav aria-label="Main" class="flex min-h-full flex-col p-2">
    {@render items()}
    <Button
      variant="ghost"
      size="icon-sm"
      class="relative mt-auto after:absolute after:-inset-1.5"
      aria-label="Close menu"
      onclick={() => menu.close()}>
      <PanelLeftIcon />
    </Button>
  </nav>
</dialog>
