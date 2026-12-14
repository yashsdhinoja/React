import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Import the ThemeApp component using a relative path
import ThemeApp from './ThemeApp.jsx';

// Mount the application into the root DOM element
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeApp />
  </StrictMode>
);