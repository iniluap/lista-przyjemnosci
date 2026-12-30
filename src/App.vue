<script setup lang="ts">
  import { usePleasuresStore } from './stores/pleasures.ts';
  import Card from './components/card.vue';

  const store = usePleasuresStore();
  const { items } = store;
  const year = new Date().getFullYear();
</script>

<template>
  <main class="grid-container">
    <header>
      <h1>Lista przyjemności</h1>
      <p>
        Dziś udało Ci się zrobić
        <strong>{{ store.selectedCount }}</strong> przyjemnych rzeczy dla
        siebie.
      </p>
    </header>
    <section>
      <ul
        role="list"
        class="items-list">
        <li
          v-for="item in items"
          :key="item.id">
          <card :item="item" />
        </li>
      </ul>
    </section>
    <footer>
      © <a href="https://paulina.s-j.me">Paulina Sędłak-Jakubowska</a>
      {{ year }}
    </footer>
  </main>
</template>

<style lang="css">
  .grid-container {
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: [page-start] 2rem [content-start] auto [content-end] 2rem [page-end];
    grid-template-rows:
      [page-start] 2rem [header-start] minmax(min-content, 10vh)
      [section-start] min-content [footer-start] auto [page-bottom];
  }

  header {
    grid-column: content-start / content-end;
    grid-row: header-start / section-start;
    padding-block-end: 2rem;
  }

  section {
    grid-column: content-start / content-end;
    grid-row: section-start / footer-start;
  }

  footer {
    grid-column: content-start / content-end;
    grid-row: footer-start / page-bottom;
    padding-block: 2rem;
  }

  .items-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
    gap: 1rem;
  }
</style>
