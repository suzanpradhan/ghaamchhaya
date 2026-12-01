import { render } from 'svelte/server';
import App from './App.svelte';
export { jsonLd, sitemap } from './seo.js';

export const renderApp = () => render(App);
