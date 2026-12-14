import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import UseMemoDemo from './UseMemoDemo'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UseMemoDemo />
  </StrictMode>,
)
