import { hydrate, mount } from 'svelte';
import './app.css';
import App from './App.svelte';

const target = document.getElementById('app');

// Production HTML is prerendered (scripts/prerender.js); dev serves an empty shell.
const app = target.firstChild ? hydrate(App, { target }) : mount(App, { target });

export default app;
