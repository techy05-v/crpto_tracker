import React, { useState, useContext } from 'react';
import logo from "../../assets/logo.png";
import arrow_icon from "../../assets/arrow_icon.png";
import "./Navbar.css";
import { CoinContext } from '../../context/CoinContext';
import { Link } from 'react-router-dom';
const Navbar = () => {
    const { setCurrency } = useContext(CoinContext);
    const [menuOpen, setMenuOpen] = useState(false);

    const currencyHandler = (event) => {
        switch (event.target.value) {
            case "usd":
                setCurrency({ name: "usd", symbol: "$" });
                break;
            case "eur":
                setCurrency({ name: "eur", symbol: "€" });
                break;
            case "inr":
                setCurrency({ name: "inr", symbol: "₹" });
                break;
            default:
                setCurrency({ name: "usd", symbol: "$" });
                break;
        }
    };

    return (
        <nav className='navbar'>
            <div className="navbar-container">
                <div className="navbar-logo">
                    <Link to="/">
                        <img src={logo} alt="Logo" className='logo' />
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <div className={`menu-icon ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
                    <span className="menu-icon-bar"></span>
                    <span className="menu-icon-bar"></span>
                    <span className="menu-icon-bar"></span>
                </div>

                {/* Menu Items */}
                <div className={menuOpen ? 'navbar-menu open' : 'navbar-menu'}>
                    <ul className='nav-links'>
                        <Link to={"/"}>
                            <li className="nav-item"><a href="#" className="nav-link active">Home</a></li>
                        </Link>
                        <li className="nav-item"><a href="#" className="nav-link">Features</a></li>
                        <li className="nav-item"><a href="#" className="nav-link">Pricing</a></li>
                        <li className="nav-item"><a href="#" className="nav-link">Blog</a></li>
                    </ul>
                </div>

                <div className='navbar-actions'>
                    <div className="currency-selector">
                        <select onChange={currencyHandler} className="currency-select">
                            <option value="usd">USD</option>
                            <option value="eur">EUR</option>
                            <option value="inr">INR</option>
                        </select>
                    </div>
                    <button className="signup-button">
                        Sign Up <img src={arrow_icon} alt="Arrow" className="button-icon" />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;