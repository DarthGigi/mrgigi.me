import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "mrgigi-me",
    compatibilityDate: "2026-03-25",
    compatibilityFlags: ["nodejs_compat"],
    domains: ["mrgigi.me"],
    workersDev: false,
    previewUrls: false,
    observability: { logs: { enabled: true } },
    env: {
      RAINDROP_ACCESS_TOKEN: bindings.secret()
    }
  }
});
