<script lang="ts">
  import { page } from "$app/state";
  import Background from "#lib/components/background.svelte";
  import Nav from "#lib/components/nav.svelte";
  import { DATA } from "#lib/data/resume";
  import "./layout.css";

  let { children } = $props();

  const url = $derived(DATA.url + page.url.pathname);
</script>

<!-- Every page and error page sets its own title, because Svelte does not restore this one. -->
<svelte:head>
  <meta name="description" content={DATA.description} />
  <link rel="canonical" href={url} />
  <meta name="theme-color" content="#0a0a0a" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={DATA.name} />
  <meta property="og:description" content={DATA.description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content="{DATA.url}/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="{DATA.name}. {DATA.description}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:creator" content="@iDarthGigi" />
</svelte:head>

<Background />

<div class="flex min-h-svh w-full">
  <Nav />
  {@render children()}
</div>
