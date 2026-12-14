import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Import the CounterReducer component using a relative path
import CounterReducer from './CounterReducer.jsx';

// Mount the component inside the 'root' DOM element
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CounterReducer />
  </StrictMode>
);