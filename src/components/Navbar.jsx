import { NavLink } from "react-router-dom";
import "./navbar.css";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="logo">MusicApp</div>

      <ul className="nav-links">
        <li>
          <NavLink to="/" className="link">
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/fav" className="link">
            Favourites
          </NavLink>
        </li>
        <li>
          <NavLink to="/library" className="link">
            Library
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}