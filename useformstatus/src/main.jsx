import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import FormStatusDemo from './form_status'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FormStatusDemo/>
  </StrictMode>,
)
