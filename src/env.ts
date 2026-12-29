import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
  RAINDROP_ACCESS_TOKEN: {
    // Optional so the site still builds and starts without it; only the bookmarks pages need it.
    schema: (value: string | undefined) => value
  }
});
