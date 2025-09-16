import React, {useContext} from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CatProp } from "../types";
import '../assets/css/AppHeader.css';
import HeaderDropdown from "./HeaderDropdown";
import {CartStore} from "../contexts/CartContext";

function AppHeader({ catList }: CatProp) {
    const location = useLocation();
    const { cart } = useContext(CartStore);
    let buttonText = "Sujith R"; // Default text
    const cartQuantity= (cart.reduce((total, item) => total + item.quantity, 0));
    if (location.pathname == "/") {

        buttonText = "Log in / Sign up"; // Set text for category page
    }

    return (
        <header>
            <Link to="/" className="logo">
                <img
                    src={require('../assets/images/site/logo-no-background.png')}
                    alt="The Story Castle"
                    className="logo-img"
                />
            </Link>

            <div className="search-bar">
                <input type="text" placeholder="Search by title" />
                <button>
                    <i style={{ fontSize: '16.5px' }} className="fa fa-search"></i>
                </button>
            </div>

            {/* Navigation Bar */}
            <nav className="nav-bar">
                <Link to="/">Home</Link>

                {/* Pass the categories down to the HeaderDropdown */}
                <HeaderDropdown categories={catList} />

                {location.pathname === "/" ? (
                    <Link to="/">Login</Link>
                ) : (
                    <Link to="/ReddyBookstoreReactState/categories">Sujith</Link>
                )}

                <Link to="/cart" className="cart">
                    <div className="cart-count">{cartQuantity}</div>
                    <i className="fa fa-shopping-cart"></i>
                </Link>
            </nav>
        </header>
    );
}

export default AppHeader;





