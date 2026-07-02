import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/contact', label: 'Contact' },
]

function Navbar() {
  const location = useLocation()

  return (
    <header className="site-header">
      <div className="brand-wrap">
        <span className="brand-mark">   
            <img 
        src="/abdu.jpg" 
        alt="Abduljewad Edres Profile" 
        className="profile-img" 
        width="60"
        height="70"
      />
      </span>
        <div>
          <p className="brand-label">ABDULJEWAD EDRES  port </p>
          <p className="brand-subtitle">Secure full-stack Webs</p>
        </div>
      </div>
      <nav className="site-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={location.pathname === item.path ? 'nav-link active' : 'nav-link'}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
