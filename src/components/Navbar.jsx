import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Sparkle } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Work', path: '/work' },
    { name: 'Skills', path: '/skills' },
    { name: 'Resume', path: '/resume' },
    { name: 'Interests', path: '/interests' },
  ];

  return (
    <header className="navbar">
      <NavLink to="/" className="logo">
        <Sparkle size={24} fill="currentColor" />
        Akshit
      </NavLink>

      <nav className={`nav-links ${isOpen ? 'open' : ''}`}>
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </NavLink>
        ))}

        <NavLink
          to="/contact"
          className="contact-btn"
          onClick={() => setIsOpen(false)}
        >
          Get in touch!
        </NavLink>
      </nav>

      <button
        className="menu-toggle"
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
};

export default Navbar;