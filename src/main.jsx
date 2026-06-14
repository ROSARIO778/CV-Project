import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Hero from './Hero.jsx'
import Bio from './Bio.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Hero />
    <h1 className="text-3xl font-bold text-center mt-10">Create Your CV</h1>
    <Bio />
  </StrictMode>,
)
