import { defineStore } from 'pinia';
import { items as staticItems } from '../data/items';
import type { Item } from '../data/items';

interface State {
  day: string;
  selectedIds: string[];
}

export const usePleasuresStore = defineStore('pleasures', {
  state: (): State => {
    return {
      day: new Date().toLocaleDateString('pl'),
      selectedIds: [] as string[]
    };
  },
  getters: {
    items(): readonly Item[] {
      return staticItems;
    },
    selectedCount(state): number {
      return state.selectedIds.length;
    }
  },
  actions: {
    toggleId(id: string) {
      this.selectedIds = this.selectedIds.includes(id)
        ? this.selectedIds.filter((selectedId) => selectedId !== id)
        : [...this.selectedIds, id];
    }
  }
});
