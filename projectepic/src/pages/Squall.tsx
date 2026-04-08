import squallpic from '../assets/squall.png'
import { useNavigate } from 'react-router-dom'
import '../css/App.css'


export default function Squall() {
    
  const navigate = useNavigate()

  return (
    <>
      <div>
        <a href="https://youtu.be/0LIEf8zNH98?si=xkZWOERmwMS12Rhn" target="_blank">
          <img src={squallpic} className="logo" alt="Squall logo" />
        </a>
      </div>
      <h1 className="name">Squall Leonhart</h1>

      <button className="b1" onClick={() => navigate('/squall')}>
        look for Rinoa
      </button>

      <div className="card">
        <p>
          "No matter what happens, even if you become the world's enemy, I'll be your knight."
        </p>
      </div>
    </>
  )
}


