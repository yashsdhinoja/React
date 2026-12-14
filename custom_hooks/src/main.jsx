import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Custom_Hooks from './Custom_Hooks.jsx'; // Use './' if it is inside the src/ folder

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Custom_Hooks />
  </StrictMode>,
);
