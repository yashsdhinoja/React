import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import UseContextDemo from './usecontext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UseContextDemo/>
  </StrictMode>,
)
