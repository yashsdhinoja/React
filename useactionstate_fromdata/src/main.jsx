import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ActionStateFormDataDemo from './form_data'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ActionStateFormDataDemo/>
  </StrictMode>,
)
