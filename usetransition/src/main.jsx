import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import TransitionDemo from './useTransition'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TransitionDemo/>
  </StrictMode>,
)
