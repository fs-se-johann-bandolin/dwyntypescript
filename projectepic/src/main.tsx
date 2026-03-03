import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Rinoa'
import Squall from './pages/Squall'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/squall" element={<Squall />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)