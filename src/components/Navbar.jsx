import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-purple-600 to-purple-800 shadow-lg sticky top-0 z-50 animate-slideInDown">
      <div className="max-w-5xl mx-auto px-8 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-white hover:scale-110 transition-transform duration-300 hover:animate-float">
          MyApp
        </Link>
        <ul className="flex gap-8 list-none">
          <li>
            <Link to="/" className="text-white font-semibold transition-all duration-300 relative group hover:text-yellow-300">
              <span className="inline-block hover:animate-wiggle">Home</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-300 group-hover:w-full transition-all duration-500"></span>
            </Link>
          </li>
          <li>
            <Link to="/about" className="text-white font-semibold transition-all duration-300 relative group hover:text-yellow-300">
              <span className="inline-block hover:animate-wiggle">About</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-300 group-hover:w-full transition-all duration-500"></span>
            </Link>
          </li>
          <li>
            <Link to="/contact" className="text-white font-semibold transition-all duration-300 relative group hover:text-yellow-300">
              <span className="inline-block hover:animate-wiggle">Contact</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-300 group-hover:w-full transition-all duration-500"></span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
