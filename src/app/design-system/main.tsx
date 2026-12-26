import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MemoryRouter } from 'react-router'
import '@/index.css'
import { DesignSystem } from './DesignSystem'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MemoryRouter initialEntries={['/products']}>
      <DesignSystem />
    </MemoryRouter>
  </StrictMode>,
)
