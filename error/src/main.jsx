import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ClassErrorDemo from './error'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClassErrorDemo/>
  </StrictMode>,
)
