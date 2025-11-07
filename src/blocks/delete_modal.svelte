<script lang="ts">
  import Modal from "$components/modal.svelte";

  interface Props {
    targetName: string;
    targetType: string;
    cancelFunc: Function;
    deleteFunc: Function;
  }
  let { targetName, targetType, cancelFunc, deleteFunc }: Props = $props();
</script>

<Modal close={cancelFunc}>
  <div class="mb-4 flex items-center gap-3">
    <div
      class="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-red-500 to-pink-600 text-white shadow-md"
    >
      <i class="bi bi-exclamation-triangle-fill text-2xl"></i>
    </div>
    <h2 class="text-3xl font-semibold text-gray-800 dark:text-gray-100">
      Delete this {targetType}?
    </h2>
  </div>

  <p class="mb-4 text-gray-600 dark:text-gray-300">
    You are about to
    <span class="font-medium text-red-600 dark:text-red-400">
      delete {targetName}.
    </span>
    <br />
    This action is irreversible and unrecoverable.
  </p>

  <div class="mt-6 flex justify-between gap-3">
    <button
      onclick={() => cancelFunc()}
      class="rounded-lg border border-gray-300 bg-white px-4 py-1 text-gray-700 shadow-sm duration-150 hover:cursor-pointer hover:bg-gray-100 hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-gray-600 dark:hover:bg-gray-700"
    >
      Cancel
    </button>
    <button
      onclick={() => deleteFunc()}
      class="rounded-lg bg-gradient-to-r from-red-500 to-pink-600 px-4 py-1 font-medium text-white shadow-md shadow-red-400 transition duration-150 hover:cursor-pointer hover:from-red-600 hover:to-pink-700 hover:shadow-lg focus:ring-2 focus:ring-red-400 focus:outline-none dark:shadow-red-900"
    >
      <i class="bi bi-trash"></i>
      Delete
    </button>
  </div>
</Modal>
