import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SuspenseDemo from './suspense.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SuspenseDemo />
  </StrictMode>,
)
