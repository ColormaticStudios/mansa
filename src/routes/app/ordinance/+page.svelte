<script lang="ts">
  import Navbar from "$blocks/navbar.svelte";

  let documentName: string = $state("");

  documentName = "New Document 1";
</script>

<Navbar title="Ordinance" {documentName} />
