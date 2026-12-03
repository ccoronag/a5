import { NavLink } from 'react-router-dom';
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="title">
        <NavLink to="/">Recipe Finder</NavLink>
      </div>

      <div className='saved'>
        <NavLink to="/saved" className={({ isActive }) => (isActive ? 'active-link' : '')}>
          Saved Recipes
        </NavLink>
      </div>
    </nav>
  );
}