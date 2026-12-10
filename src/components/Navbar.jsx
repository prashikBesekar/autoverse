import React from "react";
import { NavLink } from "react-router-dom";

function Navbar () {
    return (
        <nav className="navbar">
            <span className="logo">Autoverse</span>

            <ul className="nav-links">
                <li><NavLink to="/">Home</NavLink></li>
                <li><NavLink to="/vehicles">Vehicles</NavLink></li>
            </ul>
        </nav>
    )
}
export default Navbar;