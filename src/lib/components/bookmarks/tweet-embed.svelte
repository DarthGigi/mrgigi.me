<script module lang="ts">
  // https://docs.x.com/x-for-websites/javascript-api/guides/set-up-x-for-websites
  type Twttr = {
    ready: (callback: (twttr: Twttr) => void) => void;
    widgets: {
      createTweet: (
        id: string,
        target: HTMLElement,
        options: { theme: "dark" | "light"; dnt: boolean; conversation: "none" }
      ) => Promise<HTMLElement | undefined>;
    };
  };

  let script: Promise<Twttr> | undefined;

  function loadScript() {
    script ??= new Promise<Twttr>((resolve, reject) => {
      const element = document.createElement("script");
      element.src = "https://platform.x.com/widgets.js";
      element.onload = () => (window as typeof window & { twttr: Twttr }).twttr.ready(resolve);
      element.onerror = () => {
        script = undefined;
        reject(new Error("X's embed script is blocked or unreachable"));
      };
      document.head.append(element);
    });

    return script;
  }
</script>

<script lang="ts">
  import { useIntersectionObserver } from "runed";

  type Props = {
    id: string;
    onfail: () => void;
  };

  let { id, onfail }: Props = $props();
  let container = $state<HTMLElement>();
  let target = $state<HTMLElement>();
  let loaded = $state(false);

  async function load() {
    // X never answers for some deleted tweets, so give up after a while.
    const timeout = new Promise<undefined>((resolve) => setTimeout(resolve, 10_000));
    const embed = loadScript().then(({ widgets }) =>
      target
        ? widgets.createTweet(id, target, { theme: "dark", dnt: true, conversation: "none" })
        : undefined
    );

    loaded = Boolean(await Promise.race([embed, timeout]).catch(() => undefined));
    if (!loaded) onfail();
  }

  // X's embeds are heavy, so load each tweet only when it comes near the screen.
  useIntersectionObserver(
    () => container,
    ([entry]) => {
      if (entry.isIntersecting) load();
    },
    { once: true, threshold: 0, rootMargin: "300px" }
  );
</script>

<div bind:this={container} class="relative w-full scheme-normal" aria-busy={!loaded}>
  {#if !loaded}
    <span class="sr-only">Loading tweet...</span>
    <div class="h-80 animate-pulse rounded-xl bg-muted motion-reduce:animate-none"></div>
  {/if}
  <div
    bind:this={target}
    class={["*:my-0!", !loaded && "invisible absolute inset-x-0 top-0 h-0 overflow-hidden"]}>
  </div>
</div>
