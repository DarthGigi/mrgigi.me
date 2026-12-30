<script lang="ts">
  import ErrorMessage from "#lib/components/error-message.svelte";
  import type { ErrorProps } from "./$types";

  const { error }: ErrorProps = $props();
</script>

<ErrorMessage {error} href="/bookmarks">Back to bookmarks</ErrorMessage>
