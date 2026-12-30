<script lang="ts">
  import PixelAvatar from "#lib/components/pixel-avatar.svelte";
  import { skills } from "#lib/data/home";
  import { DATA } from "#lib/data/resume";
  import ContactSection from "#lib/sections/contact-section.svelte";
  import ProjectsSection from "#lib/sections/projects-section.svelte";
</script>

<svelte:head>
  <title>{DATA.name}</title>
</svelte:head>

<main class="mx-auto flex max-w-2xl min-w-0 flex-col gap-14 px-6 py-12 pb-24 sm:py-24">
  <section
    id="hero"
    class="flex animate-blur-down flex-col-reverse justify-between gap-2 gap-y-6 md:flex-row">
    <div class="flex flex-col gap-2">
      <h1 class="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl">
        Hi, I'm {DATA.name}
      </h1>
      <p class="max-w-150 text-muted-foreground md:text-lg lg:text-xl">{DATA.description}</p>
    </div>
    <PixelAvatar
      class="size-24 shrink-0 shadow-lg md:size-32"
      src={DATA.avatarUrl}
      alt={DATA.name} />
  </section>
  <section
    id="about"
    class="flex flex-col gap-y-4 [&_:is(h2,p)]:animate-blur-down [&_:is(h2,p)]:[--delay:calc((sibling-index()+1)*0.1s)]">
    <h2 class="text-xl font-bold">About</h2>
    <div class="space-y-5 leading-relaxed text-pretty text-muted-foreground">
      <p>
        I am a software and design engineer with a passion for building beautiful animated
        interfaces and a focus on delightful user experiences. Most of my projects are open-source
        and free to use
        <a
          href="https://x.com/ladygaga/status/284696040374927361"
          target="_blank"
          rel="external noreferrer"
          class="font-medium text-primary underline underline-offset-4">
          because I do it for the craft, not the bling
        </a>.
      </p>
      <p>
        While I have experiences across multiple different technologies and picking up new ones is
        easy for me, my toolkit of choice remains Svelte, Tailwind CSS, Drizzle ORM, shadcn/ui, and
        PostgreSQL.
      </p>
      <p>🐾 Little Monster at heart.</p>
    </div>
  </section>
  <section id="skills" class="flex flex-col gap-y-4">
    <h2 class="animate-blur-down text-xl font-bold [--delay:0.5s]">Skills</h2>

    <div class="flex flex-wrap gap-2">
      {#each skills as skill (skill)}
        <div
          class="flex h-8 animate-blur-down items-center gap-2 rounded-xl border bg-background px-4 ring-2 ring-border/20 [--delay:calc((sibling-index()+5)*0.1s)]">
          <skill.icon class="size-4 rounded" />
          <span class="text-sm font-medium">{skill.name}</span>
        </div>
      {/each}
    </div>
  </section>
  <section id="projects">
    <ProjectsSection />
  </section>
  <section id="contact">
    <ContactSection />
  </section>
</main>
