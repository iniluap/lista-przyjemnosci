import { test, expect, describe, beforeEach, vi } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import { createTestingPinia } from '@pinia/testing';
import { usePleasuresStore } from '../stores/pleasures';
import Card from './card.vue';

const item = {
  id: 'wyjdz-na-spacer',
  title: 'Wyjdz na spacer'
};

describe('Card component', () => {
  let wrapper: VueWrapper;
  let store: ReturnType<typeof usePleasuresStore>;

  beforeEach(() => {
    wrapper = mount(Card, {
      global: {
        plugins: [
          createTestingPinia({
            createSpy: vi.fn,
            stubActions: false
          })
        ]
      },
      props: { item }
    });
    store = usePleasuresStore();
  });

  test('renders provided item', () => {
    expect(wrapper.text()).toContain('Wyjdz na spacer');
  });

  test('selects the item on click', async () => {
    await wrapper.find('button').trigger('click');

    expect(store.toggleId).toHaveBeenCalledWith('wyjdz-na-spacer');
    expect(wrapper.classes()).toContain('selected');
  });
});
