import { defineStore } from 'pinia';
import { items as staticItems } from '../data/items';
import type { Item } from '../data/items';

interface State {
  day: string;
  selectedIds: string[];
}

export interface PersistedDay {
  v: number;
  day: string;
  selectedIds: string[];
}

const STORAGE_KEY = 'lista-przyjemnosci:day';
let dayVersion = 1;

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
      this.ensureToday();

      this.selectedIds = this.selectedIds.includes(id)
        ? this.selectedIds.filter((selectedId) => selectedId !== id)
        : [...this.selectedIds, id];
    },
    ensureToday() {
      const today = new Date().toLocaleDateString('pl');
      if (this.day === today) return;

      this.day = today;
      this.selectedIds = [];
      dayVersion = 1;
    }
  }
});

export function loadDay(): PersistedDay | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as PersistedDay) : null;
  } catch {
    return null;
  }
}

export function saveDay(state: Pick<State, 'day' | 'selectedIds'>): void {
  try {
    const daySnapshot: PersistedDay = {
      v: dayVersion,
      day: state.day,
      selectedIds: [...state.selectedIds]
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(daySnapshot));

    dayVersion++;
  } catch {
    console.error('An error occurred when saving data to localStorage.');
  }
}

export function startPersistence(store: ReturnType<typeof usePleasuresStore>) {
  return store.$subscribe((mutation, state) => saveDay(state));
}
