<script lang="ts">
  import { DATA } from "#lib/data/resume";
  import { Button } from "#lib/components/ui/button";
  import type { Snippet } from "svelte";

  type Props = { error: App.Error; href: string; children: Snippet };

  const { error, href, children }: Props = $props();
  const title = $derived(error.status === 404 ? error.message : "This page could not be loaded");
</script>

<svelte:head>
  <title>{title} | {DATA.name}</title>
</svelte:head>

<div class="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
  <h1 class="text-2xl font-semibold text-balance">{title}</h1>
  {#if error.status !== 404}
    <p class="text-muted-foreground">Try again in a few minutes.</p>
  {/if}
  <Button {href} variant="outline">{@render children()}</Button>
</div>
