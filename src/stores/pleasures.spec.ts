import { setActivePinia, createPinia } from 'pinia';
import { STORAGE_KEY, usePleasuresStore, type PersistedDay } from './pleasures';
import { describe, beforeEach, test, expect, vi, afterEach } from 'vitest';
import { items as staticItems } from '../data/items';

describe('Pleasures Store', () => {
  beforeEach((): void => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 29, 10, 0));
    localStorage.clear();
    setActivePinia(createPinia());
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test(`includes only today's items`, () => {
    const today = new Date(2026, 11, 26, 10, 0).toLocaleDateString('pl');
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        v: 1,
        day: today,
        selectedIds: [staticItems[0].id]
      } as PersistedDay)
    );
    const pleasures = usePleasuresStore();

    expect(pleasures.selectedIds.length).toBe(0);
  });

  test('returns all items', () => {
    const pleasures = usePleasuresStore();
    expect(pleasures.items.length).toBe(staticItems.length);
  });

  test('returns selected items', () => {
    const pleasures = usePleasuresStore();
    expect(pleasures.selectedIds.length).toBe(0);
  });

  test('returns previously selected items', () => {
    const today = new Date().toLocaleDateString('pl');
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        v: 1,
        day: today,
        selectedIds: [staticItems[0].id]
      } as PersistedDay)
    );
    const pleasures = usePleasuresStore();

    expect(pleasures.selectedIds.length).toBe(1);
  });

  test('returns empty state when localStorage fails', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(null));
    const pleasures = usePleasuresStore();

    expect(pleasures.selectedIds.length).toBe(0);
  });

  test('toggles given ID in selectedIds', () => {
    const pleasures = usePleasuresStore();
    expect(pleasures.selectedIds).not.toEqual([staticItems[1].id]);

    pleasures.toggleId(staticItems[1].id);
    expect(pleasures.selectedIds).toEqual([staticItems[1].id]);
  });
});
