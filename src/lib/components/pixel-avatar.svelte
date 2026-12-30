<script lang="ts">
  import { prefersReducedMotion } from "svelte/motion";

  let { src, alt, class: className }: { src: string; alt: string; class?: string } = $props();

  // Shows the picture as 6 x 6 blocks and doubles the block count every 150 ms.
  function reveal(canvas: HTMLCanvasElement) {
    let timer: ReturnType<typeof setTimeout>;
    const image = new Image();
    image.onload = () => {
      const full = canvas.clientWidth * devicePixelRatio;
      (function draw(blocks: number) {
        canvas.width = canvas.height = Math.min(blocks, full);
        canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
        if (blocks < full) timer = setTimeout(draw, 150, blocks * 2);
      })(prefersReducedMotion.current ? full : 6);
    };
    image.src = src;
    return () => clearTimeout(timer);
  }
</script>

<div role="img" aria-label={alt} class={["overflow-hidden rounded-full", className]}>
  <canvas class="size-full [image-rendering:pixelated]" {@attach reveal}></canvas>
</div>
