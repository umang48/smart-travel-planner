import { MapPin, Sparkles } from 'lucide-react'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <MapPin className="logo-icon" />
          <h1>Smart Travel Planner</h1>
          <Sparkles className="sparkle-icon" />
        </div>
        <p className="tagline">Plan your perfect journey with intelligent route optimization</p>
      </div>
    </header>
  )
}

export default Header
