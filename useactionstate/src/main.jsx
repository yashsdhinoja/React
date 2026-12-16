import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ActionStateDemo from './useActionState.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ActionStateDemo />
  </StrictMode>,
)
