<script lang="ts">
  import {
    TimelineEvent,
    timelineEventActionState,
  } from "$lib/timeline.svelte.ts";

  import Navbar from "$blocks/navbar.svelte";
  import DeleteModal from "$blocks/delete_modal.svelte";

  import { dndzone, type DndEvent } from "svelte-dnd-action";
  import { flip } from "svelte/animate";

  const animationDurationMs = 100;

  let documentName: string = $state("");

  let eventsById: { [key: number]: TimelineEvent } = {};
  let events: Array<TimelineEvent> = $state([]);

  let newName: string = $state("");
  let newDescription: string = $state("");
  let newDescriptionLines = $derived(newDescription.split(/\n/g));

  let nameEmptyError: boolean = $state(false);

  let deleteModalOpen: boolean = $state(false);
  let deleteModalTarget: number = $state(0);

  function resetFields() {
    newName = "";
    newDescription = "";
  }

  function createEvent(index: number) {
    let newEvent = new TimelineEvent(newName, newDescriptionLines);
    eventsById[newEvent.id] = newEvent;
    events.splice(index + 1, 0, newEvent);
    resetFields();
  }

  function deleteEvent(id: number) {
    for (let iter = 0; iter < events.length; iter++) {
      if (events[iter].id == id) {
        events.splice(iter, 1);
      }
    }
    delete eventsById[id];
  }

  function editEvent(id: number) {
    let thisEvent = eventsById[id];

    thisEvent.name = newName;
    thisEvent.description = newDescriptionLines;
    resetFields();
  }

  function handleDnd(e: CustomEvent<DndEvent<TimelineEvent>>) {
    events = e.detail.items;
  }

  documentName = "New Document 1";
</script>

<svelte:head>
  <title>Mansa</title>
</svelte:head>

{#snippet createFirstEventCard()}
  <div
    class="w-[95%] space-y-4 rounded-xl border border-gray-300 bg-white p-6 shadow-lg sm:max-w-md dark:border-gray-800 dark:bg-gray-900"
  >
    <p class="text-lg font-semibold text-gray-800 dark:text-gray-100">
      <i class="bi bi-calendar-plus pr-1"></i>
      Create your first event
    </p>

    <div class="flex flex-col space-y-2">
      <label class="text-gray-700 dark:text-gray-300" for="create-event-name">
        New event name
      </label>
      <input
        id="create-event-name"
        type="text"
        bind:value={newName}
        oninput={() => {
          nameEmptyError = false;
        }}
        class="textfield"
      />
      {#if nameEmptyError}
        <p class="text-red-500">Name cannot be empty.</p>
      {/if}
      <div class="flex flex-col space-y-2">
        <label
          class="text-gray-700 dark:text-gray-300"
          for="create-event-description"
        >
          New event description
        </label>
        <textarea
          id="create-event-description"
          bind:value={newDescription}
          class="textfield"
        ></textarea>
      </div>
    </div>

    <button
      onclick={() => {
        if (newName === "") {
          nameEmptyError = true;
          console.error("Event name cannot be empty.");
          return;
        }
        createEvent(1);
      }}
      class="transition-150 w-full rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 font-semibold text-white shadow-md shadow-pink-300 transition hover:cursor-pointer hover:from-purple-600 hover:to-pink-600 hover:shadow-lg dark:shadow-pink-900"
    >
      <i class="bi bi-plus-circle-fill"></i>
      Create
    </button>
  </div>
{/snippet}

{#snippet editEventCard(eventId: number)}
  {@const event = eventsById[eventId]}
  <div
    class="w-full space-y-4 rounded-xl border border-gray-300 bg-gray-50 p-6 shadow-lg duration-150 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
  >
    <div class="float-right">
      <button
        class="rounded-full px-2 py-1 duration-150 hover:cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
        aria-label="Close"
        onclick={() => {
          resetFields();
          event.actionState = timelineEventActionState.NONE;
        }}
      >
        <i class="bi bi-x-lg text-xl dark:text-white"></i>
      </button>
    </div>
    <p class="text-lg font-semibold text-gray-800 dark:text-gray-100">
      <i class="bi bi-calendar-range pr-1"></i>
      Edit event: {event.name}
    </p>

    <div class="flex w-full flex-col space-y-2">
      <label class="text-gray-700 dark:text-gray-300" for="create-event-name">
        New event name
      </label>
      <input
        id="create-event-name"
        type="text"
        bind:value={newName}
        oninput={() => {
          nameEmptyError = false;
        }}
        class="textfield"
      />
      {#if nameEmptyError}
        <p class="text-red-500">Name cannot be empty.</p>
      {/if}
    </div>

    <div class="flex flex-col space-y-2">
      <label
        class="text-gray-700 dark:text-gray-300"
        for="create-event-description"
      >
        New event description
      </label>
      <textarea
        id="create-event-description"
        bind:value={newDescription}
        class="textfield"
      ></textarea>
    </div>

    <button
      onclick={() => {
        if (newName === "") {
          nameEmptyError = true;
          console.error("Event name cannot be empty.");
          return;
        }
        editEvent(eventId);
        event.actionState = timelineEventActionState.NONE;
      }}
      class="w-full rounded-lg bg-gradient-to-r from-green-400 to-blue-500 px-4 py-2 font-semibold text-white shadow-md shadow-blue-300 transition duration-150 hover:cursor-pointer hover:from-green-500 hover:to-blue-600 hover:shadow-lg dark:shadow-blue-900"
    >
      <i class="bi bi-check-circle-fill"></i>
      Apply
    </button>
  </div>
{/snippet}

{#snippet newEventCard(eventParentId: number)}
  {@const eventParent = eventsById[eventParentId]}
  <div
    class="w-full space-y-4 rounded-xl border border-gray-300 bg-gray-50 p-6 shadow-lg duration-150 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
  >
    <div class="float-right">
      <button
        class="rounded-full px-2 py-1 duration-150 hover:cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
        aria-label="Close"
        onclick={() => {
          resetFields();
          eventParent.actionState = timelineEventActionState.NONE;
        }}
      >
        <i class="bi bi-x-lg text-xl dark:text-white"></i>
      </button>
    </div>
    <p class="text-lg font-semibold text-gray-800 dark:text-gray-100">
      <i class="bi bi-calendar-plus"></i>
      Create a new event
    </p>

    <div class=" flex w-full flex-col space-y-2">
      <label class="text-gray-700 dark:text-gray-300" for="create-event-name">
        Event name
      </label>
      <input
        id="create-event-name"
        type="text"
        bind:value={newName}
        class="textfield"
        oninput={() => {
          nameEmptyError = false;
        }}
      />
      {#if nameEmptyError}
        <p class="text-red-500">Name cannot be empty.</p>
      {/if}
    </div>

    <div class="flex flex-col space-y-2">
      <label
        class="text-gray-700 dark:text-gray-300"
        for="create-event-description"
      >
        New event description
      </label>
      <textarea
        id="create-event-description"
        bind:value={newDescription}
        class="textfield"
      ></textarea>
    </div>

    <button
      class="w-full rounded-lg bg-gradient-to-r from-green-400 to-blue-500 px-4 py-2 font-semibold text-white shadow-md shadow-blue-300 transition duration-150 hover:cursor-pointer hover:from-green-500 hover:to-blue-600 hover:shadow-lg dark:shadow-blue-900"
      onclick={() => {
        if (newName === "") {
          nameEmptyError = true;
          console.error("Event name cannot be empty.");
          return;
        }
        createEvent(events.indexOf(eventParent));
        eventParent.actionState = timelineEventActionState.NONE;
      }}
    >
      <i class="bi bi-plus-circle-fill"></i>
      Create
    </button>
  </div>
{/snippet}

{#snippet timelineEventCard(event: TimelineEvent)}
  <div
    class="my-2 rounded-xl border border-gray-300 bg-white p-4 shadow-md transition hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
  >
    <div class="float-right">
      {#snippet iconButton(icon: string, label: string, func: Function)}
        <button
          class="rounded-full px-2 py-1 duration-150 hover:cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
          aria-label={label}
          onclick={() => {
            func();
          }}
        >
          <i class="bi {icon} text-xl dark:text-white"></i>
        </button>
      {/snippet}
      {@render iconButton("bi-trash", "Delete event", () => {
        deleteModalOpen = true;
        deleteModalTarget = event.id;
      })}
      {@render iconButton("bi-pencil-square", "Edit event", () => {
        event.actionState = timelineEventActionState.EDIT;
        newName = event.name;
        newDescription = event.description.join("\n");
      })}
      {@render iconButton("bi-plus-lg", "Create new event", () => {
        resetFields();
        event.actionState = timelineEventActionState.CREATE;
      })}
    </div>
    <p class="m-1 text-xl font-bold text-gray-800 dark:text-gray-100">
      <i class="bi bi-calendar-event pr-1"></i>
      {event.name}
    </p>
    <p class="text-gray-600 dark:text-gray-300">
      {#each event.description as descriptionLine}
        {descriptionLine}
        {#if event.description.length > 1}
          <br />
        {/if}
      {/each}
    </p>
  </div>
  {#if event.actionState === timelineEventActionState.CREATE}
    {@render newEventCard(event.id)}
  {:else if event.actionState === timelineEventActionState.EDIT}
    {@render editEventCard(event.id)}
  {/if}
{/snippet}

<Navbar title="Temporance" {documentName} />

<main class="flex min-h-screen flex-col items-center space-y-6">
  {#if events.length == 0}
    {@render createFirstEventCard()}
  {:else}
    <div class="w-[90%] space-y-4 sm:max-w-md">
      <ul
        use:dndzone={{
          items: events,
          flipDurationMs: animationDurationMs,
          dropTargetStyle: {},
        }}
        onconsider={handleDnd}
        onfinalize={handleDnd}
        class="space-y-2"
      >
        {#each events as event (event.id)}
          <li
            class="relative focus:outline-none"
            animate:flip={{ duration: animationDurationMs }}
          >
            {@render timelineEventCard(event)}
          </li>
        {/each}
      </ul>
    </div>
  {/if}
</main>

{#if deleteModalOpen}
  {@const eventToDelete = eventsById[deleteModalTarget]}
  <DeleteModal
    targetName={eventToDelete.name}
    targetType="event"
    cancelFunc={() => {
      deleteModalTarget = 0;
      deleteModalOpen = false;
    }}
    deleteFunc={() => {
      deleteEvent(deleteModalTarget);
      deleteModalTarget = 0;
      deleteModalOpen = false;
    }}
  />
{/if}
