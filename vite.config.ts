import adapter from "@sveltejs/adapter-cloudflare";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import devtoolsJson from "vite-plugin-devtools-json";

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
  ]
});
