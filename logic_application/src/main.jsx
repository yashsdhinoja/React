import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import LogicForm from './LogicForm.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LogicForm />
  </StrictMode>,
)
