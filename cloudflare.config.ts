import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "mrgigi-me",
    compatibilityDate: "2026-03-25",
    compatibilityFlags: ["nodejs_compat"],
    domains: ["mrgigi.me"],
    workersDev: false,
    previewUrls: false,
    observability: {
      logs: {
        enabled: true,
        headSamplingRate: 1,
        persist: true,
        invocationLogs: true
      },
      traces: {
        enabled: false,
        persist: true,
        headSamplingRate: 1
      }
    },
    env: {
      RAINDROP_ACCESS_TOKEN: bindings.secret()
    }
  }
});
