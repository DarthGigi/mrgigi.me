<script lang="ts">
  import ErrorMessage from "#lib/components/error-message.svelte";
  import type { ErrorProps } from "./$types";

  const { error }: ErrorProps = $props();
</script>

<main class="flex-1">
  <ErrorMessage {error} href="/">Go to the home page</ErrorMessage>
</main>
