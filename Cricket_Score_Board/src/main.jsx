import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Import the CricketScoreboard component
import CricketScoreboard from './CricketScoreboard.jsx';

// Render the scoreboard inside the root DOM node
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CricketScoreboard />
  </StrictMode>
);