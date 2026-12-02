import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { createPinia } from 'pinia';
import App from '../App.vue';

describe('App', () => {
  it('renders the scenario with its start task', () => {
    const wrapper = mount(App, { global: { plugins: [createPinia()] } });

    expect(wrapper.text()).toContain('start');
  });
});
