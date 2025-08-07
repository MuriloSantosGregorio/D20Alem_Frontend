  import React from 'react';
  import { Link } from 'react-router-dom';
  import Logo from '../../assets/img/D20Alem_provisorio.png';
  import '../../assets/styles/components/navbar.css';

  const Navbar: React.FC = () => {
    return (
      <nav className="navbar">
        <div className="logo">
          <img src= {Logo} alt="D20Alem logo" />
        </div>
        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/characters">Characters</Link>
          </li>
          <li>
            <Link to="/create">Create</Link>
          </li>
        </ul>
        <button className="profile-button">Profile</button>
      </nav>
    );
  };

  export default Navbar;