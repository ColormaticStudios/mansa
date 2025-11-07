<script lang="ts">
  import Navbar from "$blocks/navbar.svelte";
  import DeleteModal from "$blocks/delete_modal.svelte";

  import KebabMenu from "$components/kebab_menu.svelte";
  import Modal from "$components/modal.svelte";

  let documentIndexToDelete: number = $state(0);
  let deleteModalOpen: boolean = $state(false);

  let documentIndexToInspect: number = $state(0);
  let inspectModalOpen: boolean = $state(false);

  interface Document {
    name: string;
    id: string;
    type: string;
    renaming: boolean;
    renamingString: string;
  }
  interface DocumentList extends Array<Document> {}
  const documents: DocumentList = $state([
    {
      name: "New Document 1",
      id: "189354",
      type: "temporance",
      renaming: false,
      renamingString: "",
    },
    {
      name: "New Document 2",
      id: "588665",
      type: "temporance",
      renaming: false,
      renamingString: "",
    },
    {
      name: "New Document 3",
      id: "023758",
      type: "temporance",
      renaming: false,
      renamingString: "",
    },
    {
      name: "New Document 4",
      id: "283457",
      type: "temporance",
      renaming: false,
      renamingString: "",
    },
  ]);
</script>

<Navbar title="Documents" />

<main>
  <ul class="flex flex-wrap">
    {#each documents as document, documentIndex (document.id)}
      {@const url = `/app/${document.type}?d=${document.id}`}
      <li
        class="m-4 w-sm rounded-xl border border-gray-300 bg-gray-200 p-1 dark:border-gray-800 dark:bg-gray-900"
      >
        <a href={url} aria-label="Document preview">
          <div
            class="mb-1 h-[200px] rounded-[8px] border border-gray-400 bg-gray-300 dark:border-gray-700 dark:bg-gray-800"
          ></div>
        </a>
        <div class="p-2 dark:text-white">
          <a href={url}>
            {document.name}
          </a>
          <div class="float-right">
            <KebabMenu
              options={[
                {
                  name: "Rename",
                  icon: "pencil-square",
                  function: () => {
                    document.renamingString = document.name;
                    document.renaming = true;
                  },
                },
                {
                  name: "Details",
                  icon: "file-earmark-text",
                  function: () => {
                    documentIndexToInspect = documentIndex;
                    inspectModalOpen = true;
                  },
                },
                {
                  name: "Delete",
                  icon: "trash",
                  function: () => {
                    documentIndexToDelete = documentIndex;
                    deleteModalOpen = true;
                  },
                },
              ]}
            />
          </div>
        </div>
        {#if document.renaming}
          <div
            class="absolute rounded-lg border border-gray-400 bg-gray-300 p-1 dark:border-gray-700 dark:bg-gray-800"
          >
            <button
              class="rounded-full px-2 py-1 duration-150 hover:cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
              aria-label="Cancel renaming"
              onclick={() => {
                document.renaming = false;
                document.renamingString = "";
              }}
            >
              <i class="bi bi-x-lg text-xl dark:text-white"></i>
            </button>
            <input
              type="text"
              class="rounded-md px-2 py-1 focus:outline-2 focus:outline-purple-400 dark:text-white"
              bind:value={document.renamingString}
            />
            <button
              class="rounded-full px-2 py-1 duration-150 hover:cursor-pointer hover:bg-green-200 dark:hover:bg-green-600"
              aria-label="Cancel renaming"
              onclick={() => {
                document.renaming = false;
                document.name = document.renamingString;
                document.renamingString = "";
              }}
            >
              <i class="bi bi-check-lg text-xl dark:text-white"></i>
            </button>
          </div>
        {/if}
      </li>
    {/each}
  </ul>
</main>

{#if inspectModalOpen}
  {@const inspectModaltarget = documents[documentIndexToInspect]}
  {@const close = () => {
    documentIndexToInspect = 0;
    inspectModalOpen = false;
  }}
  <Modal {close}>
    <div class="float-right">
      <button
        class="rounded-full px-2 py-1 duration-150 hover:cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
        aria-label="Close modal"
        onclick={close}
      >
        <i class="bi bi-x-lg text-xl dark:text-white"></i>
      </button>
    </div>
    <p class="text-3xl font-semibold text-gray-800 dark:text-gray-100">
      <i class="bi bi-file-earmark-text pr-1"></i>
      {inspectModaltarget.name}
    </p>
    <p class="pt-3 dark:text-white">
      Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus
      ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus
      duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar
      vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl
      malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class
      aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos
      himenaeos.
    </p>
  </Modal>
{/if}

{#if deleteModalOpen}
  {@const deleteModalTarget = documents[documentIndexToDelete]}
  <DeleteModal
    targetName={deleteModalTarget.name}
    targetType="document"
    cancelFunc={() => {
      documentIndexToDelete = 0;
      deleteModalOpen = false;
    }}
    deleteFunc={() => {
      documents.splice(documentIndexToDelete, 1);
      documentIndexToDelete = 0;
      deleteModalOpen = false;
    }}
  />
{/if}
