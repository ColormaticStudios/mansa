<script lang="ts">
  import { onMount } from "svelte";

  let menu = $state() as HTMLElement;
  let menuButton = $state() as HTMLElement;
  let open: boolean = $state(false);

  function onDocumentClick(event: MouseEvent) {
    if (!menu) return;
    const target = event.target as Node;
    if (open && !menu.contains(target) && !menuButton.contains(target))
      open = false;
  }

  onMount(() => {
    document.addEventListener("click", onDocumentClick);
    return () => {
      document.removeEventListener("click", onDocumentClick);
    };
  });

  interface Props {
    options: {
      name: string;
      icon: string;
      function: Function;
    }[];
  }
  let { options }: Props = $props();
</script>

<button
  bind:this={menuButton}
  onclick={() => {
    open = !open;
  }}
  class="rounded-full px-1 duration-150 hover:cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
  aria-label="Open document menu"
>
  <i class="bi bi-three-dots-vertical"></i>
</button>

{#if open}
  <div
    bind:this={menu}
    class="absolute z-100 rounded-lg border border-gray-400 bg-gray-300 py-1 dark:border-gray-700 dark:bg-gray-800"
  >
    <ul>
      {#each options as option}
        <li class="">
          <button
            class="block w-full cursor-pointer px-2 py-1 transition-[background-color] duration-200 hover:bg-gray-200 dark:hover:bg-gray-700"
            onclick={() => {
              option.function();
              open = false;
            }}
          >
            <i class="bi bi-{option.icon} float-left pr-2"></i>
            {option.name}
          </button>
        </li>
      {/each}
    </ul>
  </div>
{/if}
