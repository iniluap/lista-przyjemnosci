import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { usePleasuresStore, startPersistence } from './stores/pleasures.ts';

import './reset.css';
import './style.css';
import App from './App.vue';

const pinia = createPinia();
const app = createApp(App);

app.use(pinia);
const pleasures = usePleasuresStore();
startPersistence(pleasures);

// ensure proper state on initial load and PWA revisit
pleasures.ensureToday();
document.addEventListener('pageshow', pleasures.ensureToday);

app.mount('#app');
