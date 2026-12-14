import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Import the TaskManager component from the local file
import Taskmanager from './taskmanager'

// Find the 'root' div in index.html and render the React component inside it
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Taskmanager />
  </StrictMode>,
)
