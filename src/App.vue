<script setup lang="ts">
  import { usePleasuresStore } from './stores/pleasures.ts';

  const store = usePleasuresStore();
  const { items } = store;
</script>

<template>
  <ul>
    <li
      v-for="item in items"
      :key="item.id">
      {{ item.title }}
    </li>
  </ul>
</template>
