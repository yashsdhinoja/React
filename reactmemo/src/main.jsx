import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactMemoDemo from './reactmemo'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReactMemoDemo />
  </StrictMode>
)
