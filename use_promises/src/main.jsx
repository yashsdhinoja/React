import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import UsePromiseDemo from './promise'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UsePromiseDemo/>
  </StrictMode>,
)
