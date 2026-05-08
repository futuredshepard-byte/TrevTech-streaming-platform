import { Link } from "react-router-dom"
import "./Welcome.css"

export default function Welcome() {
  return (
    <div className="welcome">
      
      <div className="overlay"></div>

      <div className="welcome-content">
        {/* <img src="/welcome-pic.png" alt="Welcome" className="welcome-pic" /> */}
        <h1 className="title">🎵 TrevTech Streaming 🎵 </h1>
        <p className="subtitle">Feel the music. Anywhere. Anytime.</p>

        <Link to="/home" className="enter-btn">
          Enter App →
        </Link>
      </div>

      {/* floating circles */}
      <div className="circle c1"></div>
      <div className="circle c2"></div>
      <div className="circle c3"></div>

    </div>
  )
}