<script setup lang="ts">
  import type { Item } from '../data/items';
  import { computed } from 'vue';
  import { usePleasuresStore } from '../stores/pleasures';

  const store = usePleasuresStore();
  const props = defineProps<{
    item: Item;
  }>();

  const isSelected = computed(() => store.selectedSet.has(props.item.id));
</script>

<template>
  <button
    @click="store.toggleId(item.id)"
    class="item"
    :class="{ selected: isSelected }">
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
    border-radius: 1rem;
    border: none;
    background: #ffffff;
  }

  .selected {
    background: var(--gradient-light);
  }
</style>
