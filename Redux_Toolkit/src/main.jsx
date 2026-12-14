import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReduxToolkitDemo from './redux'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReduxToolkitDemo/>
  </StrictMode>,
)
