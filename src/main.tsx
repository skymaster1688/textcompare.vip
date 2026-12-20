try {
  let _fetch = window.fetch;
  const getFetch = () => _fetch;
  const setFetch = (v: typeof fetch) => { _fetch = v; };

  if (typeof Window !== 'undefined' && Window.prototype) {
    try {
      Object.defineProperty(Window.prototype, 'fetch', {
        get: getFetch,
        set: setFetch,
        configurable: true,
        enumerable: true,
      });
    } catch (e) {}
  }
  try {
    Object.defineProperty(window, 'fetch', {
      get: getFetch,
      set: setFetch,
      configurable: true,
      enumerable: true,
    });
  } catch (e) {}
} catch (e) {}

import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootElement = document.getElementById('root')!;
const hasServerContent = rootElement.children.length > 0;

if (hasServerContent) {
  hydrateRoot(
    rootElement,
    <StrictMode>
      <App />
    </StrictMode>
  );
} else {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}