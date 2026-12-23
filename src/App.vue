<script setup lang="ts">
  import { usePleasuresStore } from './stores/pleasures.ts';

  const store = usePleasuresStore();
  const { items } = store;
</script>

<template>
  <p>
    Dziś udało Ci się zrobić {{ store.selectedCount }} przyjemnych rzeczy dla
    siebie
  </p>
  <ul class="grid-container">
    <li
      v-for="item in items"
      :key="item.id">
      <button @click="store.toggleId(item.id)">{{ item.title }}</button>
    </li>
  </ul>
</template>
