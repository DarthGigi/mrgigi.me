<script lang="ts">
  import { DATA } from "#lib/data/resume";
</script>

<div class="relative animate-blur-down rounded-xl border bg-background p-10">
  <div class="absolute -top-4 left-1/2 -translate-x-1/2 rounded-xl border bg-primary px-4 py-1">
    <span class="text-sm font-medium text-primary-foreground">Contact</span>
  </div>
  <div class="flex flex-col items-center gap-4 text-center">
    <h2 class="text-3xl font-bold tracking-tighter sm:text-5xl">Get in Touch</h2>
    <p class="max-w-lg text-balance text-muted-foreground">
      <a
        href={DATA.social.X.url}
        target="_blank"
        rel="external noreferrer"
        class="font-medium text-primary underline underline-offset-4">
        Just dm me on Twitter/X
      </a>
      and I'll respond whenever I can.
    </p>
    <p class="max-w-lg text-xs text-balance text-muted-foreground">
      Didn't include my email because of the spam bots. I will ignore all soliciting.
    </p>
  </div>
</div>
