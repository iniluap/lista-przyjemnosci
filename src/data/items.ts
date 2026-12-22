import raw from './items.json';

export interface Item {
  id: string;
  title: string;
}

export const items: Item[] = raw;
