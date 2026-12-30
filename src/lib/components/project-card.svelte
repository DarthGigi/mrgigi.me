<script lang="ts">
  import type { Project } from "#lib/data/home";
  import GitHubLogo from "#lib/components/svg/github.svelte";
  import { Badge } from "#lib/components/ui/badge";
  import GlobeIcon from "@lucide/svelte/icons/globe";

  const { title, url, source, image, description, technologies }: Project = $props();
</script>

{#snippet badge(href: string, label: string, Icon: typeof GlobeIcon | typeof GitHubLogo)}
  <Badge
    {href}
    target="_blank"
    rel="external noreferrer"
    variant="secondary"
    aria-label="{label} of {title}">
    <Icon />
    {label}
  </Badge>
{/snippet}

<div class="flex animate-blur-down flex-col overflow-hidden rounded-xl border">
  <div class="relative">
    <!-- The badges link to the same places, so the picture stays out of the tab order. -->
    <a
      href={url}
      target="_blank"
      rel="external noreferrer"
      tabindex="-1"
      aria-hidden="true"
      class="block">
      <img src={image} alt="" loading="lazy" class="h-48 w-full bg-muted object-cover" />
    </a>
    <div class="absolute top-2 right-2 flex gap-2">
      {@render badge(url, "Website", GlobeIcon)}
      {@render badge(source, "Source", GitHubLogo)}
    </div>
  </div>
  <div class="flex flex-1 flex-col gap-3 bg-background p-6">
    <div class="flex flex-col gap-1">
      <h3 class="font-semibold">{title}</h3>
      <p class="text-xs text-muted-foreground">{new URL(url).host}</p>
    </div>
    <p class="flex-1 text-xs/relaxed text-pretty text-muted-foreground">{description}</p>
    <div class="flex flex-wrap gap-1">
      {#each technologies as technology (technology)}
        <Badge class="h-6 text-[11px]" variant="outline">{technology}</Badge>
      {/each}
    </div>
  </div>
</div>
