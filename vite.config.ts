import { fileURLToPath } from "node:url";
import adapter from "@sveltejs/adapter-cloudflare";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import devtoolsJson from "vite-plugin-devtools-json";

const src = fileURLToPath(new URL("./src", import.meta.url));

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      compilerOptions: {
        // defaults to rune mode for the project. Can be removed in svelte 6.
        runes: true,
        experimental: {
          async: true
        }
      },
      experimental: {
        remoteFunctions: true
      },
      adapter: adapter()
    }),
    devtoolsJson()
  ],
  // Only imported lazily, so Vite would find it mid-request, reload, and answer the first bookmarks page with a 500.
  optimizeDeps: { include: ["sveltweet"] },
  ssr: { optimizeDeps: { include: ["sveltweet"] } },
  resolve: {
    alias: {
      // Mirrors `imports` in package.json, but lets Vite resolve imports without file extensions.
      "#lib": `${src}/lib`,
      $components: `${src}/lib/components`,
      $ui: `${src}/lib/components/ui`,
      $utils: `${src}/lib/utils`,
      $hooks: `${src}/lib/hooks`,
      $src: src
    }
  }
});
