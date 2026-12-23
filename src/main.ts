import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { usePleasuresStore, startPersistence } from './stores/pleasures.ts';

import './style.css';
import App from './App.vue';

const pinia = createPinia();
const app = createApp(App);

app.use(pinia);
const pleasures = usePleasuresStore();
startPersistence(pleasures);
app.mount('#app');
