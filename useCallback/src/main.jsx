import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import UseCallbackDemo from './useCallback'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UseCallbackDemo/>
  </StrictMode>,
)
