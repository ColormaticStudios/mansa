<script lang="ts">
  interface Props {
    children?: import("svelte").Snippet;
    close: Function;
  }
  let { children, close }: Props = $props();

  let content = $state() as HTMLElement;
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div
  class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
  onclick={(event: MouseEvent) => {
    const target = event.target as Node;
    if (!content.contains(target)) {
      close();
    }
  }}
>
  <div
    class="w-[80%] rounded-2xl border border-gray-400 bg-gray-50 p-6 shadow-2xl sm:w-[70%] md:w-[60%] lg:w-[50%] xl:w-[40%] 2xl:w-[30%] dark:border-gray-800 dark:bg-gray-900"
    bind:this={content}
  >
    {@render children?.()}
  </div>
</div>
