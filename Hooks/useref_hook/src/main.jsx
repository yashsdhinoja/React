import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Import the FocusInput component using a relative path
import FocusInput from './FocusInput.jsx';

// Mount the component inside the 'root' DOM element
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FocusInput />
  </StrictMode>
);