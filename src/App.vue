<script setup lang="ts">
  import { usePleasuresStore } from './stores/pleasures.ts';

  const store = usePleasuresStore();
  const { items } = store;
</script>

<template>
  <ul class="grid-container">
    <li
      v-for="item in items"
      :key="item.id">
      <button>{{ item.title }}</button>
    </li>
  </ul>
</template>
