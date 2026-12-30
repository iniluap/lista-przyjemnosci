<script setup lang="ts">
  import type { Item } from '../data/items';
  import { usePleasuresStore } from '../stores/pleasures';

  const store = usePleasuresStore();
  const props = defineProps<{
    item: Item;
  }>();
</script>

<template>
  <button
    @click="store.toggleId(item.id)"
    class="item">
    {{ item.title }}
  </button>
</template>

<style lang="css">
  .item {
    display: block;
    width: 100%;
    min-height: 6rem;
    padding-inline: 1.5rem;
    text-align: start;
  }
</style>
