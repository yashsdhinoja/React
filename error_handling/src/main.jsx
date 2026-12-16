import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import FunctionErrorDemo from './errorhandling'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FunctionErrorDemo/>
  </StrictMode>,
)
