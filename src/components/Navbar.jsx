
import React from 'react';
import './Navbar.css';
import logo from '../assets/logo.png';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="logo-container">
                <img src={logo} alt="Jarurat Care Logo" className="logo" />
            </div>
        </nav>
    );
};

export default Navbar;
