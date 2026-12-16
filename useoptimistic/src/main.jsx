import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import OptimisticDemo from './optimait'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <OptimisticDemo/>
  </StrictMode>,
)
