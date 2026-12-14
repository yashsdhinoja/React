import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import LazyDemo from './lazy'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LazyDemo/>
  </StrictMode>,
)
