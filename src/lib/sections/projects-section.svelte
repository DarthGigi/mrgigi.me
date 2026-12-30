<script lang="ts">
  import ProjectCard from "#lib/components/project-card.svelte";
  import { projects } from "#lib/data/home";
  import { DATA } from "#lib/data/resume";
</script>

<div class="flex flex-col gap-y-8">
  <div class="flex animate-blur-down flex-col items-center gap-y-4">
    <div class="flex w-full items-center">
      <div
        class="h-px flex-1 bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent">
      </div>
      <div class="rounded-xl border bg-primary px-4 py-1">
        <span class="text-sm font-medium text-primary-foreground">My Projects</span>
      </div>
      <div
        class="h-px flex-1 bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent">
      </div>
    </div>
    <div class="flex flex-col items-center gap-y-3">
      <h2 class="text-3xl font-bold tracking-tighter sm:text-4xl">Check out my projects</h2>
      <p class="text-center text-balance text-muted-foreground md:text-lg/relaxed">
        I work on a variety of projects. Here are a few of them. The rest is on
        <a
          href={DATA.social.GitHub.url}
          target="_blank"
          rel="external noreferrer"
          class="font-medium text-primary underline underline-offset-4">
          my GitHub
        </a>.
      </p>
    </div>
  </div>
  <div class="grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2">
    {#each projects as project (project)}
      <ProjectCard {...project} />
    {/each}
  </div>
</div>
