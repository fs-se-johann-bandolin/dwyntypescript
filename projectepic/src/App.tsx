
import { Routes, Route, useNavigate } from 'react-router-dom'
import rinoapic from '../assets/rinoa.png'
import Squall from './pages/Squall'
import './css/App.css'

function Home() {
  const navigate = useNavigate()

  return (
    <>
      <div>
        <a href="https://www.youtube.com/watch?v=H8gaMmwaEM0" target="_blank">
          <img src={rinoapic} className="logo" alt="Rinoa logo" />
        </a>
      </div>
      <h1 className="name">Rinoa Heartilly</h1>

      <button className="b1" onClick={() => navigate('/squall')}>
        wait for Squall
      </button>

      <div className="card">
        <p>
          "I'll be here... Why? I'll be waiting... for what? I'll be waiting for you. So... if you come here, you'll find me. I promise."
        </p>
      </div>
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/squall" element={<Squall />} />
    </Routes>
  )
}

export default App
