<script lang="ts">
  interface Props {
    title: string;
    documentName?: string;
  }
  let { title, documentName }: Props = $props();
</script>

<nav class="grid items-center px-6 py-3 wrap-anywhere">
  <div class="justify-self-start">
    <span class="text-2xl font-bold dark:text-white">{title}</span>
    {#if documentName}
      <span class="pl-4 text-2xl text-gray-200 dark:text-gray-300">
        {documentName}
      </span>
    {/if}
  </div>
  <div class="flex justify-self-end"></div>
</nav>
